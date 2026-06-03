import { motion } from 'framer-motion';
import { BookOpen, Languages, TrendingUp, Award } from 'lucide-react';
import StatCard from '../components/StatCard';
import GlassCard from '../components/GlassCard';

const stats = [
  { icon: Languages, label: 'Translations', value: '1,234', change: 12, changeType: 'positive', delay: 0 },
  { icon: BookOpen, label: 'Courses Enrolled', value: '5', change: 25, changeType: 'positive', delay: 0.1 },
  { icon: TrendingUp, label: 'Weekly Streak', value: '7 days', change: 40, changeType: 'positive', delay: 0.2 },
  { icon: Award, label: 'Achievements', value: '12', change: 3, changeType: 'positive', delay: 0.3 },
];

const recentActivity = [
  { action: 'Translated a document', detail: 'English → Spanish', time: '2 hours ago', color: 'bg-blue-500' },
  { action: 'Completed a lesson', detail: 'French Basics: Module 3', time: '5 hours ago', color: 'bg-purple-500' },
  { action: 'Achievement unlocked', detail: '7-Day Streak', time: '1 day ago', color: 'bg-amber-500' },
  { action: 'Started new course', detail: 'Japanese for Beginners', time: '2 days ago', color: 'bg-emerald-500' },
];

const courses = [
  { title: 'Spanish Basics', progress: 75, lessons: '12/16', level: 'Beginner' },
  { title: 'French Intermediate', progress: 45, lessons: '9/20', level: 'Intermediate' },
  { title: 'Japanese for Beginners', progress: 20, lessons: '3/15', level: 'Beginner' },
];

export default function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-bold text-surface-900 dark:text-white">Dashboard Overview</h2>
        <p className="text-surface-500 dark:text-surface-400 mt-1">Welcome back! Here&apos;s your learning summary.</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((item) => (
              <div key={item.time} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${item.color}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-surface-900 dark:text-white">{item.action}</p>
                  <p className="text-xs text-surface-500 dark:text-surface-400">{item.detail}</p>
                </div>
                <span className="text-xs text-surface-400 whitespace-nowrap">{item.time}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-4">Current Courses</h3>
          <div className="space-y-5">
            {courses.map((course) => (
              <div key={course.title}>
                <div className="flex items-center justify-between mb-1.5">
                  <div>
                    <p className="text-sm font-medium text-surface-900 dark:text-white">{course.title}</p>
                    <p className="text-xs text-surface-500 dark:text-surface-400">{course.lessons} lessons &bull; {course.level}</p>
                  </div>
                  <span className="text-sm font-medium text-surface-900 dark:text-white">{course.progress}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-surface-200 dark:bg-surface-700 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${course.progress}%` }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
