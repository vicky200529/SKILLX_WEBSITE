import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function GlassCard({ children, className, delay = 0, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={clsx('glass rounded-2xl p-6', className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
