import { motion } from 'framer-motion';
import { Play, Clock, Star, Lock } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const courses = [
  {
    title: 'Spanish for Beginners',
    description: 'Start your Spanish journey with basic vocabulary and phrases.',
    lessons: 16,
    duration: '8 hours',
    level: 'Beginner',
    progress: 75,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'French Intermediate',
    description: 'Enhance your French with advanced grammar and conversation.',
    lessons: 20,
    duration: '12 hours',
    level: 'Intermediate',
    progress: 45,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Japanese Basics',
    description: 'Learn Hiragana, Katakana, and basic Japanese expressions.',
    lessons: 15,
    duration: '10 hours',
    level: 'Beginner',
    progress: 20,
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'German Grammar',
    description: 'Master German grammar rules and sentence structures.',
    lessons: 22,
    duration: '14 hours',
    level: 'Advanced',
    progress: 0,
    color: 'from-orange-500 to-red-500',
    locked: true,
  },
];

export default function Learning() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-surface-900 dark:text-white">Learning</h2>
        <p className="text-surface-500 dark:text-surface-400 mt-1">Continue your learning journey.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course, index) => (
          <motion.div
            key={course.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`glass rounded-2xl p-6 ${course.locked ? 'opacity-60' : 'hover:shadow-xl'} transition-all relative overflow-hidden`}
          >
            {course.locked && (
              <div className="absolute top-4 right-4 p-2 rounded-full bg-surface-200 dark:bg-surface-700">
                <Lock size={16} className="text-surface-400" />
              </div>
            )}

            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${course.color} p-2.5 mb-4 shadow-lg`}>
              <Star className="w-full h-full text-white" />
            </div>

            <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-1">{course.title}</h3>
            <p className="text-sm text-surface-500 dark:text-surface-400 mb-4">{course.description}</p>

            <div className="flex items-center gap-4 mb-4 text-xs text-surface-500 dark:text-surface-400">
              <span className="flex items-center gap-1">
                <Play size={12} />
                {course.lessons} lessons
              </span>
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {course.duration}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-surface-100 dark:bg-surface-800">{course.level}</span>
            </div>

            {course.progress > 0 && (
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-surface-500 dark:text-surface-400">Progress</span>
                  <span className="font-medium text-surface-700 dark:text-surface-300">{course.progress}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-surface-200 dark:bg-surface-700 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${course.progress}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={`h-full rounded-full bg-gradient-to-r ${course.color}`}
                  />
                </div>
              </div>
            )}

            <button
              disabled={course.locked}
              className={`w-full px-4 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                course.locked
                  ? 'bg-surface-100 dark:bg-surface-800 text-surface-400'
                  : course.progress > 0
                    ? 'bg-primary-600 hover:bg-primary-700 text-white'
                    : 'bg-primary-600 hover:bg-primary-700 text-white'
              }`}
            >
              {course.locked ? 'Locked' : course.progress > 0 ? 'Continue' : 'Start Course'}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
