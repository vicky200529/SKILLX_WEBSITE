import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, AlertCircle, Volume2, VolumeX, Trash2, Loader2, Accessibility } from 'lucide-react';
import { HandLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';
import WebcamView from '../components/WebcamView';
import TranslationPanel from '../components/TranslationPanel';

const BUFFER_SIZE = 10;
const CONFIDENCE_THRESHOLD = 7;

export default function Demo() {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const lastVideoTimeRef = useRef(-1);
  const requestRef = useRef(null);
  const detectedWordRef = useRef('');
  const smoothingBufferRef = useRef([]);

  const [handLandmarker, setHandLandmarker] = useState(null);
  const [isModelLoading, setIsModelLoading] = useState(true);
  const [isTracking, setIsTracking] = useState(true);
  const [detectedWord, setDetectedWord] = useState('');
  const [gestureHistory, setGestureHistory] = useState([]);
  const [isSpeechEnabled, setIsSpeechEnabled] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function initMediaPipe() {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm'
        );
        const landmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
            delegate: 'GPU',
          },
          runningMode: 'VIDEO',
          numHands: 2,
        });
        setHandLandmarker(landmarker);
        setIsModelLoading(false);
      } catch (err) {
        console.error('MediaPipe init error:', err);
        setError('Failed to load AI model');
        setIsModelLoading(false);
      }
    }
    initMediaPipe();
  }, []);

  const speak = useCallback((text) => {
    if (!isSpeechEnabled || !text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.1;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  }, [isSpeechEnabled]);

  const recognizeGesture = useCallback((result) => {
    if (!result.landmarks || result.landmarks.length === 0) return null;

    const hands = result.landmarks;

    const getHandData = (landmarks) => {
      const isFingerUp = (tip, pip, mcp) => {
        const dy1 = landmarks[pip].y - landmarks[tip].y;
        const dy2 = landmarks[mcp].y - landmarks[pip].y;
        return dy1 > 0.04 && dy1 + dy2 > 0.06;
      };

      const indexUp = isFingerUp(8, 6, 5);
      const middleUp = isFingerUp(12, 10, 9);
      const ringUp = isFingerUp(16, 14, 13);
      const pinkyUp = isFingerUp(20, 18, 17);

      const thumbDist = Math.sqrt(
        (landmarks[4].x - landmarks[5].x) ** 2 +
        (landmarks[4].y - landmarks[5].y) ** 2
      );
      const thumbUp = thumbDist > 0.12;

      const dist = (p1, p2) => Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
      const isFoodShape = dist(landmarks[4], landmarks[8]) < 0.05 && dist(landmarks[4], landmarks[12]) < 0.05;

      const isPointingLeft = landmarks[8].x < landmarks[5].x - 0.12;
      const isPointingRight = landmarks[8].x > landmarks[5].x + 0.12;

      return { indexUp, middleUp, ringUp, pinkyUp, thumbUp, isFoodShape, isPointingLeft, isPointingRight, landmarks };
    };

    const h1 = getHandData(hands[0]);
    const h2 = hands.length > 1 ? getHandData(hands[1]) : null;

    if (h1 && h2) {
      const h1Flat = h1.indexUp && h1.middleUp && h1.ringUp && h1.pinkyUp;
      const h2Fist = !h2.indexUp && !h2.middleUp && !h2.ringUp && !h2.pinkyUp;
      const h2Flat = h2.indexUp && h2.middleUp && h2.ringUp && h2.pinkyUp;
      const h1Fist = !h1.indexUp && !h1.middleUp && !h1.ringUp && !h1.pinkyUp;

      if ((h1Flat && h2Fist) || (h2Flat && h1Fist)) return 'HELP';
      if (h1Flat && h2Flat) return 'STOP';
    }

    if (h1.isFoodShape) return 'FOOD';
    if (h1.indexUp && !h1.middleUp && h1.ringUp && h1.pinkyUp) return 'MEDICINE';
    if (h1.indexUp && h1.thumbUp && !h1.middleUp && !h1.ringUp && !h1.pinkyUp) return 'DANGER';
    if (!h1.indexUp && !h1.middleUp && !h1.ringUp && h1.pinkyUp && !h1.thumbUp) return 'BAD';
    if (h1.thumbUp && !h1.indexUp && !h1.middleUp && !h1.ringUp && !h1.pinkyUp) return 'GOOD';

    if (h1.indexUp && h1.middleUp && !h1.ringUp && !h1.pinkyUp) {
      const d = Math.abs(h1.landmarks[8].x - h1.landmarks[12].x);
      if (d < 0.03) return 'REST ROOM';
      if (h1.thumbUp) return 'NO';
      return 'WAIT';
    }

    if (h1.indexUp && h1.middleUp && h1.ringUp && h1.pinkyUp) {
      const angle = Math.abs(h1.landmarks[8].x - h1.landmarks[0].x);
      if (angle > 0.22) return 'SLEEP';
      const spread = Math.abs(h1.landmarks[8].x - h1.landmarks[20].x);
      if (spread > 0.2) return 'PLEASE';
      if (h1.thumbUp) return 'HELLO';
      return 'THANK YOU';
    }

    if (h1.indexUp && !h1.middleUp && !h1.ringUp && !h1.pinkyUp) {
      if (h1.isPointingLeft) return 'LEFT';
      if (h1.isPointingRight) return 'RIGHT';
      return 'GO';
    }

    if (!h1.indexUp && !h1.middleUp && !h1.ringUp && !h1.pinkyUp) {
      if (h1.thumbUp) return 'YES';
      return 'SORRY';
    }

    return null;
  }, []);

  const drawLandmarks = useCallback((landmarks) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    landmarks.forEach((hand) => {
      ctx.strokeStyle = '#f9f506';
      ctx.lineWidth = 3;
      ctx.lineJoin = 'round';

      const drawPath = (indices) => {
        ctx.beginPath();
        indices.forEach((idx, i) => {
          const x = hand[idx].x * canvas.width;
          const y = hand[idx].y * canvas.height;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
      };

      drawPath([0, 1, 2, 3, 4]);
      drawPath([0, 5, 6, 7, 8]);
      drawPath([0, 9, 10, 11, 12]);
      drawPath([0, 13, 14, 15, 16]);
      drawPath([0, 17, 18, 19, 20]);
      drawPath([5, 9, 13, 17]);

      ctx.fillStyle = '#007aff';
      hand.forEach((landmark) => {
        const x = landmark.x * canvas.width;
        const y = landmark.y * canvas.height;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();
      });
    });
  }, []);

  const predictWebcam = useCallback(() => {
    const videoEl = webcamRef.current?.getVideoEl?.();
    if (!videoEl || !handLandmarker || !isTracking) {
      requestRef.current = requestAnimationFrame(predictWebcam);
      return;
    }

    if (videoEl.readyState >= 2) {
      const startTimeMs = performance.now();
      if (lastVideoTimeRef.current !== videoEl.currentTime) {
        lastVideoTimeRef.current = videoEl.currentTime;

        const canvas = canvasRef.current;
        if (canvas) {
          canvas.width = videoEl.videoWidth || 1280;
          canvas.height = videoEl.videoHeight || 720;
        }

        const result = handLandmarker.detectForVideo(videoEl, startTimeMs);

        if (result.landmarks) {
          drawLandmarks(result.landmarks);
        }

        const rawGesture = recognizeGesture(result);

        if (rawGesture) {
          smoothingBufferRef.current.push(rawGesture);
          if (smoothingBufferRef.current.length > BUFFER_SIZE) {
            smoothingBufferRef.current.shift();
          }

          const counts = {};
          smoothingBufferRef.current.forEach((g) => {
            counts[g] = (counts[g] || 0) + 1;
          });

          let bestGesture = '';
          let maxCount = 0;
          for (const [g, count] of Object.entries(counts)) {
            if (count > maxCount) {
              maxCount = count;
              bestGesture = g;
            }
          }

          if (maxCount >= CONFIDENCE_THRESHOLD && bestGesture !== detectedWordRef.current) {
            detectedWordRef.current = bestGesture;
            setDetectedWord(bestGesture);
            setGestureHistory((prev) => [bestGesture, ...prev].slice(0, 10));
            speak(bestGesture);
          }
        }
      }
    }
    requestRef.current = requestAnimationFrame(predictWebcam);
  }, [handLandmarker, isTracking, speak, recognizeGesture, drawLandmarks]);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(predictWebcam);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [predictWebcam]);

  const toggleTracking = () => setIsTracking((prev) => !prev);
  const toggleSpeech = () => setIsSpeechEnabled((prev) => !prev);
  const clearText = () => {
    detectedWordRef.current = '';
    setDetectedWord('');
    setGestureHistory([]);
    smoothingBufferRef.current = [];
  };

  const gestureGuide = [
    ['🖐️', 'Hello / Stop'], ['✊', 'Yes / Sorry'], ['👍', 'Good'], ['👎', 'Bad'],
    ['🤌', 'Food'], ['🙏', 'Please / Thanks'], ['☝️', 'Go / Point'], ['👈', 'Left'],
    ['👉', 'Right'], ['✌️', 'No / Wait'], ['🤞', 'Rest Room'], ['🤙', 'Danger'],
    ['💊', 'Medicine'], ['🛌', 'Sleep'], ['🆘', 'Help (2 hands)'],
  ];

  return (
    <div className="min-h-screen pt-20 pb-12 bg-surface-50 dark:bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={20} className="text-primary-500" />
            <span className="text-sm font-medium text-primary-600 dark:text-primary-400 uppercase tracking-wider">
              AI Demo
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-surface-900 dark:text-white">
                Sign Language Recognition
              </h1>
              <p className="text-surface-500 dark:text-surface-400 mt-1">
                Real-time hand gesture translation powered by MediaPipe. No login required.
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs text-surface-400">
              <span className={`w-2 h-2 rounded-full ${handLandmarker ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              {isModelLoading ? 'Loading Model...' : 'Model Ready'}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 space-y-4">
            <WebcamView ref={webcamRef} canvasRef={canvasRef} />

            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={toggleSpeech}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isSpeechEnabled
                    ? 'glass text-emerald-600 dark:text-emerald-400 hover:shadow-md'
                    : 'glass text-surface-400 hover:text-surface-600 dark:hover:text-surface-300'
                }`}
              >
                {isSpeechEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                {isSpeechEnabled ? 'Speech ON' : 'Speech OFF'}
              </button>

              <button
                onClick={clearText}
                disabled={!detectedWord}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium glass text-surface-500 dark:text-surface-400 hover:text-red-500 hover:shadow-md transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <Trash2 size={16} />
                Clear
              </button>

              <button
                onClick={toggleTracking}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isTracking
                    ? 'glass text-primary-600 dark:text-primary-400 hover:shadow-md'
                    : 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${isTracking ? 'bg-emerald-500' : 'bg-red-500'}`} />
                {isTracking ? 'Tracking ON' : 'Paused'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <TranslationPanel
              detectedWord={detectedWord}
              gestureHistory={gestureHistory}
              isTranslating={isTracking && !!handLandmarker}
              isSpeechEnabled={isSpeechEnabled}
              isModelLoading={isModelLoading}
              error={error}
              onToggleSpeech={toggleSpeech}
              onClear={clearText}
            />

            <div className="glass rounded-2xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-surface-500 dark:text-surface-400 mb-3 flex items-center gap-1.5">
                <Accessibility size={14} />
                Gesture Guide
              </h3>
              <div className="grid grid-cols-2 gap-1.5">
                {gestureGuide.map(([emoji, label]) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-surface-50 dark:bg-dark-800 text-xs text-surface-500 dark:text-surface-400"
                  >
                    <span className="text-sm">{emoji}</span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-4 rounded-xl glass"
        >
          <div className="flex items-start gap-3">
            <AlertCircle size={18} className="text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-surface-900 dark:text-white">Testing Notice</p>
              <p className="text-xs text-surface-500 dark:text-surface-400 mt-1">
                This is a public demo for testing purposes. Hand gesture recognition runs entirely in your browser using MediaPipe.
                No data is sent to any server. If the AI model fails to load, please check your internet connection.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
