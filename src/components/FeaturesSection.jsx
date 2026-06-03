import { motion } from 'framer-motion';
import { Languages, BookOpen, BarChart3, Zap, Shield, Users } from 'lucide-react';

const features = [
  {
    icon: Languages,
    title: 'Real-Time Translation',
    description: 'Translate text, speech, and images instantly with AI-powered accuracy across 100+ languages.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: BookOpen,
    title: 'Interactive Courses',
    description: 'Learn at your own pace with structured courses, quizzes, and interactive exercises.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: BarChart3,
    title: 'Progress Analytics',
    description: 'Track your learning journey with detailed insights, streaks, and performance metrics.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Zap,
    title: 'AI-Powered Suggestions',
    description: 'Get smart recommendations for words, phrases, and lessons based on your level.',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Enterprise-grade encryption ensures your data and conversations stay private.',
    color: 'from-indigo-500 to-violet-500',
  },
  {
    icon: Users,
    title: 'Community Learning',
    description: 'Connect with fellow learners, practice together, and share your progress.',
    color: 'from-rose-500 to-amber-500',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-20 lg:py-28">
      <div className="absolute inset-0 bg-surface-50/50 dark:bg-dark-900/50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-primary-600 dark:text-primary-400 uppercase tracking-wider">
            Features
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-surface-900 dark:text-white">
            Everything You Need
          </h2>
          <p className="mt-4 text-surface-500 dark:text-surface-400 max-w-2xl mx-auto">
            Powerful tools designed to make language learning and translation seamless, efficient, and enjoyable.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group glass rounded-2xl p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} p-2.5 mb-4 shadow-lg`}>
                <feature.icon className="w-full h-full text-white" />
              </div>
              <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
