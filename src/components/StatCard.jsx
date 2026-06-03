import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function StatCard({ icon: Icon, label, value, change, changeType = 'positive', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="glass-strong rounded-xl p-5"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-surface-500 dark:text-surface-400 mb-1">{label}</p>
          <p className="text-2xl font-bold text-surface-900 dark:text-white">{value}</p>
        </div>
        <div className="p-2.5 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400">
          <Icon size={20} />
        </div>
      </div>
      {change !== undefined && (
        <div className="mt-3 flex items-center gap-1.5">
          <span
            className={clsx(
              'text-xs font-medium px-2 py-0.5 rounded-full',
              changeType === 'positive'
                ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20'
                : 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20'
            )}
          >
            {changeType === 'positive' ? '+' : ''}{change}%
          </span>
          <span className="text-xs text-surface-400">vs last month</span>
        </div>
      )}
    </motion.div>
  );
}
