import { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, AlertCircle } from 'lucide-react';
import WebcamView from '../components/WebcamView';
import TranslationPanel from '../components/TranslationPanel';
import api from '../services/api';

export default function Demo() {
  const webcamRef = useRef(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [translation, setTranslation] = useState(null);
  const [translationError, setTranslationError] = useState(null);

  const startTranslation = useCallback(async () => {
    if (!webcamRef.current) {
      setTranslationError('No camera frame available. Please start the camera first.');
      return;
    }

    const frame = webcamRef.current.captureFrame();
    if (!frame) {
      setTranslationError('No camera frame available. Please start the camera first.');
      return;
    }

    setIsTranslating(true);
    setTranslationError(null);
    setTranslation(null);

    try {
      const payload = {
        image: frame,
        timestamp: Date.now(),
      };

      const { data } = await api.post('/api/translate', payload);
      setTranslation(data);
    } catch (err) {
      if (err.code === 'ERR_NETWORK' || err.message?.includes('Network Error')) {
        setTranslationError('Backend Offline');
      } else if (err.response) {
        setTranslationError(err.response.data?.message || 'Translation failed');
      } else {
        setTranslationError('Backend Offline');
      }
    } finally {
      setIsTranslating(false);
    }
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-12 bg-surface-50 dark:bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={20} className="text-primary-500" />
            <span className="text-sm font-medium text-primary-600 dark:text-primary-400 uppercase tracking-wider">
              AI Demo
            </span>
          </div>
          <h1 className="text-3xl font-bold text-surface-900 dark:text-white">
            AI Translation Demo
          </h1>
          <p className="text-surface-500 dark:text-surface-400 mt-1">
            Test the AI-powered sign language translation. No login required.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 space-y-4">
            <WebcamView ref={webcamRef} />

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={startTranslation}
              disabled={isTranslating}
              className="w-full px-6 py-3.5 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 disabled:opacity-60 text-white font-medium rounded-xl transition-all shadow-lg shadow-primary-500/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isTranslating ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Translating...
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  Start AI Translation
                </>
              )}
            </motion.button>
          </div>

          <div className="lg:col-span-2">
            <TranslationPanel
              translation={translation}
              isTranslating={isTranslating}
              error={translationError}
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 p-4 rounded-xl glass"
        >
          <div className="flex items-start gap-3">
            <AlertCircle size={18} className="text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-surface-900 dark:text-white">Testing Notice</p>
              <p className="text-xs text-surface-500 dark:text-surface-400 mt-1">
                This is a public demo for testing purposes. Camera frames are sent to the backend for AI processing.
                No data is stored permanently. If the backend is offline, the page will display a &quot;Backend Offline&quot; message.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
