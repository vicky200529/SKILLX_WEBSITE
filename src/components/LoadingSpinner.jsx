import { motion } from 'framer-motion';

export default function LoadingSpinner({ size = 40, text = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20">
      <motion.div
        className="relative"
        style={{ width: size, height: size }}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      >
        <div
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary-500 border-r-accent-500"
          style={{ width: size, height: size }}
        />
      </motion.div>
      {text && (
        <p className="text-sm text-surface-500 dark:text-surface-400 animate-pulse">{text}</p>
      )}
    </div>
  );
}
