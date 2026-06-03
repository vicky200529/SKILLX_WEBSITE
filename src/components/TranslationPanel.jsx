import { motion, AnimatePresence } from 'framer-motion';
import { Languages, Loader2, AlertCircle } from 'lucide-react';

export default function TranslationPanel({ translation, isTranslating, error }) {
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="p-4 border-b border-surface-200 dark:border-surface-700 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Languages size={18} className="text-accent-500" />
          <h3 className="font-semibold text-surface-900 dark:text-white">Translation Panel</h3>
        </div>
        {isTranslating && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400">
            <Loader2 size={12} className="animate-spin" />
            Processing
          </span>
        )}
      </div>

      <div className="p-6 min-h-[240px]">
        <AnimatePresence mode="wait">
          {error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center justify-center h-full py-8"
            >
              <AlertCircle size={36} className="text-red-400 mb-3" />
              <p className="text-red-400 font-medium text-sm">{error}</p>
              <p className="text-surface-500 text-xs mt-1">
                {error === 'Backend Offline'
                  ? 'The AI translation service is currently unavailable. Please try again later.'
                  : 'Something went wrong with the translation.'}
              </p>
            </motion.div>
          ) : isTranslating ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-full py-8"
            >
              <div className="relative mb-4">
                <div className="w-12 h-12 rounded-full border-2 border-surface-200 dark:border-surface-700" />
                <div className="absolute inset-0 w-12 h-12 rounded-full border-2 border-transparent border-t-primary-500 border-r-accent-500 animate-spin" />
              </div>
              <p className="text-surface-500 dark:text-surface-400 text-sm">Analyzing frame with AI...</p>
            </motion.div>
          ) : translation ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5"
            >
              <div>
                <p className="text-xs font-medium text-surface-400 uppercase tracking-wider mb-2">
                  Detected Sign
                </p>
                <div className="p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-900/30">
                  <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    {translation.detectedSign || translation.detected || '—'}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs font-medium text-surface-400 uppercase tracking-wider mb-2">
                  Generated Sentence
                </p>
                <div className="p-4 rounded-xl bg-accent-50 dark:bg-accent-900/20 border border-accent-100 dark:border-accent-900/30">
                  <p className="text-lg font-medium text-surface-900 dark:text-white">
                    {translation.generatedSentence || translation.sentence || translation.text || '—'}
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-full py-8"
            >
              <Languages size={40} className="text-surface-300 dark:text-surface-600 mb-3" />
              <p className="text-surface-400 text-sm font-medium">Waiting for input</p>
              <p className="text-surface-400 text-xs mt-1">Start the camera and click "Start AI Translation"</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
