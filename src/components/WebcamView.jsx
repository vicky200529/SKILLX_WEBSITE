import { forwardRef, useRef, useState, useCallback, useEffect, useImperativeHandle } from 'react';
import { motion } from 'framer-motion';
import { Camera, CameraOff, Loader2 } from 'lucide-react';

const WebcamView = forwardRef(function WebcamView({ canvasRef, onStreamReady }, ref) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsStreaming(false);
    setStatus('idle');
    setError(null);
  }, []);

  const startCamera = useCallback(async () => {
    try {
      setError(null);
      setStatus('requesting');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user',
        },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current.play();
          if (onStreamReady) onStreamReady();
        };
      }
      setIsStreaming(true);
      setStatus('live');
    } catch (err) {
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setError('Camera permission required');
        setStatus('denied');
      } else if (err.name === 'NotFoundError') {
        setError('No camera device found');
        setStatus('error');
      } else {
        setError('Unable to access camera');
        setStatus('error');
      }
    }
  }, [onStreamReady]);

  const captureFrame = useCallback(() => {
    const video = videoRef.current;
    if (!video || video.readyState < 2) return null;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0);
    return canvas.toDataURL('image/jpeg', 0.8);
  }, []);

  useImperativeHandle(ref, () => ({
    captureFrame,
    isStreaming: () => isStreaming,
    getVideoEl: () => videoRef.current,
    getStream: () => streamRef.current,
    startCamera,
    stopCamera,
  }), [captureFrame, isStreaming, startCamera, stopCamera]);

  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="p-4 border-b border-surface-200 dark:border-surface-700 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Camera size={18} className="text-primary-500" />
          <h3 className="font-semibold text-surface-900 dark:text-white">Camera Feed</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
            status === 'live'
              ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400'
              : status === 'requesting'
                ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400'
                : 'bg-surface-100 dark:bg-surface-800 text-surface-400'
          }`}>
            {status === 'live' && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            )}
            {status === 'live' ? 'Live' : status === 'requesting' ? 'Requesting...' : 'Offline'}
          </span>
          {isStreaming && (
            <button
              onClick={stopCamera}
              className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors cursor-pointer"
              title="Stop Camera"
            >
              <CameraOff size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="relative bg-black">
        {error ? (
          <div className="aspect-video flex items-center justify-center p-8">
            <div className="text-center">
              <CameraOff size={40} className="mx-auto mb-3 text-red-400" />
              <p className="text-red-400 font-medium text-sm">{error}</p>
              {status === 'denied' && (
                <p className="text-surface-500 text-xs mt-2">
                  Please allow camera access in your browser settings and try again.
                </p>
              )}
              <button
                onClick={startCamera}
                className="mt-4 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                Try Again
              </button>
            </div>
          </div>
        ) : (
          <div className="relative aspect-video">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`w-full h-full object-cover scale-x-[-1] ${isStreaming ? 'opacity-80' : 'opacity-0'}`}
            />
            {canvasRef && (
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full pointer-events-none scale-x-[-1]"
              />
            )}
          </div>
        )}

        {!isStreaming && !error && (
          <div className="absolute inset-0 flex items-center justify-center bg-surface-900/80">
            <div className="text-center">
              <Camera size={48} className="mx-auto mb-3 text-surface-400" />
              <p className="text-surface-300 font-medium text-sm mb-4">Camera is off</p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={startCamera}
                disabled={status === 'requesting'}
                className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 disabled:opacity-60 text-white text-sm font-medium rounded-xl transition-all flex items-center gap-2 mx-auto cursor-pointer"
              >
                {status === 'requesting' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Requesting...
                  </>
                ) : (
                  <>
                    <Camera size={16} />
                    Start Camera
                  </>
                )}
              </motion.button>
            </div>
          </div>
        )}
      </div>

      <div className="p-3 bg-surface-50 dark:bg-dark-800/50 flex items-center justify-between text-xs text-surface-400">
        <span>Status: {status === 'live' ? 'Streaming' : status === 'denied' ? 'Permission Denied' : status === 'requesting' ? 'Requesting Permission' : 'Idle'}</span>
        {isStreaming && (
          <button
            onClick={stopCamera}
            className="text-red-400 hover:text-red-500 transition-colors cursor-pointer"
          >
            Stop Camera
          </button>
        )}
      </div>
    </div>
  );
});

export default WebcamView;
