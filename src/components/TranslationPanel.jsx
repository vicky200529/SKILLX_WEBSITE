import { motion, AnimatePresence } from 'framer-motion';
import { Languages, Loader2, AlertCircle, Volume2, VolumeX } from 'lucide-react';

export default function TranslationPanel({
  translation,
  detectedWord,
  gestureHistory,
  isTranslating,
  isSpeechEnabled,
  error,
  onToggleSpeech,
  onClear,
  isModelLoading,
}) {
  const hasDetectedWord = detectedWord && detectedWord !== '...';

  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="p-4 border-b border-surface-200 dark:border-surface-700 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Languages size={18} className="text-accent-500" />
          <h3 className="font-semibold text-surface-900 dark:text-white">Translation</h3>
        </div>
        <div className="flex items-center gap-2">
          {isModelLoading && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400">
              <Loader2 size={12} className="animate-spin" />
              Loading AI
            </span>
          )}
          {isTranslating && !isModelLoading && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400">
              <Loader2 size={12} className="animate-spin" />
              Tracking
            </span>
          )}
          {onToggleSpeech && (
            <button
              onClick={onToggleSpeech}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                isSpeechEnabled
                  ? 'text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20'
                  : 'text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800'
              }`}
              title={isSpeechEnabled ? 'Mute speech' : 'Enable speech'}
            >
              {isSpeechEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            </button>
          )}
          {onClear && hasDetectedWord && (
            <button
              onClick={onClear}
              className="p-1.5 rounded-lg text-surface-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors cursor-pointer"
              title="Clear"
            >
              <span className="text-xs font-bold">✕</span>
            </button>
          )}
        </div>
      </div>

      <div className="p-6 min-h-[280px] flex flex-col">
        <AnimatePresence mode="wait">
          {isModelLoading ? (
            <motion.div
              key="loading-model"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center flex-1 py-8"
            >
              <div className="relative mb-4">
                <div className="w-12 h-12 rounded-full border-2 border-surface-200 dark:border-surface-700" />
                <div className="absolute inset-0 w-12 h-12 rounded-full border-2 border-transparent border-t-primary-500 border-r-accent-500 animate-spin" />
              </div>
              <p className="text-surface-500 dark:text-surface-400 text-sm">Initializing AI models...</p>
            </motion.div>
          ) : error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center justify-center flex-1 py-8"
            >
              <AlertCircle size={36} className="text-red-400 mb-3" />
              <p className="text-red-400 font-medium text-sm">{error}</p>
              <p className="text-surface-500 text-xs mt-1">
                {error === 'Backend Offline'
                  ? 'AI service unavailable.'
                  : error === 'Camera permission required'
                    ? 'Please allow camera access.'
                    : 'Something went wrong.'}
              </p>
            </motion.div>
          ) : hasDetectedWord ? (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col flex-1"
            >
              <p className="text-xs font-medium text-surface-400 uppercase tracking-wider mb-3">
                Detected Sign
              </p>
              <div className="flex-1 flex items-center justify-center py-4">
                <motion.p
                  key={detectedWord}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-5xl sm:text-6xl md:text-7xl font-black text-primary-500 dark:text-primary-400 text-center leading-none tracking-tighter drop-shadow-[0_0_20px_rgba(59,130,246,0.2)]"
                >
                  {detectedWord}
                </motion.p>
              </div>
              {gestureHistory && gestureHistory.length > 0 && (
                <div className="mt-4 pt-4 border-t border-surface-200 dark:border-surface-700">
                  <p className="text-xs font-medium text-surface-400 uppercase tracking-wider mb-2">
                    History
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {gestureHistory.slice(0, 6).map((word, i) => (
                      <span
                        key={`${word}-${i}`}
                        className="px-2.5 py-1 rounded-lg bg-surface-100 dark:bg-dark-800 text-xs font-medium text-surface-500 dark:text-surface-400"
                      >
                        {word}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ) : translation ? (
            <motion.div
              key="api-result"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5 flex-1"
            >
              <div>
                <p className="text-xs font-medium text-surface-400 uppercase tracking-wider mb-2">Detected Sign</p>
                <div className="p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-900/30">
                  <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    {translation.detectedSign || translation.detected || '—'}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs font-medium text-surface-400 uppercase tracking-wider mb-2">Generated Sentence</p>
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
              className="flex flex-col items-center justify-center flex-1 py-8"
            >
              <Languages size={40} className="text-surface-300 dark:text-surface-600 mb-3" />
              <p className="text-surface-400 text-sm font-medium">Waiting for input</p>
              <p className="text-surface-400 text-xs mt-1 text-center">Start the camera to begin real-time gesture recognition</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
