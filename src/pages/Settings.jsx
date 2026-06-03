import { motion } from 'framer-motion';
import { Bell, Shield, Globe, Eye, Moon, Sun, LogOut } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import ThemeToggle from '../components/ThemeToggle';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';

const settingsSections = [
  {
    title: 'Notifications',
    icon: Bell,
    items: [
      { label: 'Email notifications', description: 'Receive updates via email' },
      { label: 'Push notifications', description: 'Get push notifications in browser' },
      { label: 'Weekly digest', description: 'Receive weekly learning summary' },
    ],
  },
  {
    title: 'Privacy',
    icon: Shield,
    items: [
      { label: 'Public profile', description: 'Make your profile visible to others' },
      { label: 'Show activity', description: 'Display your learning activity' },
    ],
  },
  {
    title: 'Preferences',
    icon: Globe,
    items: [
      { label: 'Language', description: 'Interface language' },
    ],
  },
];

export default function Settings() {
  const { logout } = useAuth();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-surface-900 dark:text-white">Settings</h2>
        <p className="text-surface-500 dark:text-surface-400 mt-1">Customize your experience.</p>
      </motion.div>

      <GlassCard>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-surface-100 dark:bg-dark-800">
              <Eye size={18} className="text-surface-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-surface-900 dark:text-white">Theme</p>
              <p className="text-xs text-surface-500 dark:text-surface-400">Toggle dark and light mode</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </GlassCard>

      {settingsSections.map((section) => (
        <GlassCard key={section.title}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400">
              <section.icon size={18} />
            </div>
            <h3 className="font-semibold text-surface-900 dark:text-white">{section.title}</h3>
          </div>
          <div className="space-y-4">
            {section.items.map((item) => (
              <div key={item.label} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-medium text-surface-900 dark:text-white">{item.label}</p>
                  <p className="text-xs text-surface-500 dark:text-surface-400">{item.description}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-9 h-5 bg-surface-200 dark:bg-surface-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-surface-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-600" />
                </label>
              </div>
            ))}
            {section.title === 'Preferences' && (
              <select className="w-full px-4 py-2.5 rounded-lg bg-white dark:bg-dark-800 border border-surface-200 dark:border-surface-700 text-surface-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 text-sm">
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
              </select>
            )}
          </div>
        </GlassCard>
      ))}

      <GlassCard>
        <button
          onClick={logout}
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors cursor-pointer"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </GlassCard>
    </div>
  );
}
