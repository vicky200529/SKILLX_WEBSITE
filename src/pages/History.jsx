import { motion } from 'framer-motion';
import { Clock, Trash2, Languages, Search } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const historyItems = [
  { id: 1, sourceText: 'Hello, how are you?', translatedText: 'Hola, ¿cómo estás?', from: 'English', to: 'Spanish', date: '2024-01-15', time: '2 hours ago' },
  { id: 2, sourceText: 'Good morning', translatedText: 'Buenos días', from: 'English', to: 'Spanish', date: '2024-01-15', time: '5 hours ago' },
  { id: 3, sourceText: 'Thank you very much', translatedText: 'Merci beaucoup', from: 'English', to: 'French', date: '2024-01-14', time: '1 day ago' },
  { id: 4, sourceText: 'Where is the train station?', translatedText: 'Wo ist der Bahnhof?', from: 'English', to: 'German', date: '2024-01-14', time: '1 day ago' },
  { id: 5, sourceText: 'I love learning languages', translatedText: 'Adoro aprender idiomas', from: 'English', to: 'Spanish', date: '2024-01-13', time: '2 days ago' },
];

export default function History() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h2 className="text-2xl font-bold text-surface-900 dark:text-white">Translation History</h2>
          <p className="text-surface-500 dark:text-surface-400 mt-1">Your past translations at a glance.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors cursor-pointer">
          <Trash2 size={16} />
          Clear All
        </button>
      </motion.div>

      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
        <input
          type="text"
          placeholder="Search translations..."
          className="w-full pl-9 pr-4 py-2.5 rounded-lg glass text-sm text-surface-900 dark:text-white placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
        />
      </div>

      <div className="space-y-3">
        {historyItems.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-xl p-4 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Languages size={14} className="text-primary-500 shrink-0" />
                  <span className="text-xs text-surface-500 dark:text-surface-400">
                    {item.from} → {item.to}
                  </span>
                </div>
                <p className="text-sm text-surface-900 dark:text-white font-medium mb-0.5">{item.sourceText}</p>
                <p className="text-sm text-surface-500 dark:text-surface-400">{item.translatedText}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right">
                  <p className="text-xs text-surface-400">{item.time}</p>
                </div>
                <button className="p-1.5 rounded-lg text-surface-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors cursor-pointer">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
