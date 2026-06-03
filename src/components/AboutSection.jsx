import { motion } from 'framer-motion';
import { Target, Lightbulb, Heart } from 'lucide-react';

const stats = [
  { label: 'Active Users', value: '10K+' },
  { label: 'Languages', value: '100+' },
  { label: 'Courses', value: '500+' },
  { label: 'Countries', value: '50+' },
];

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To make language learning accessible, effective, and enjoyable for everyone worldwide.',
  },
  {
    icon: Lightbulb,
    title: 'Our Vision',
    description: 'A world where language barriers no longer exist, enabling global communication and understanding.',
  },
  {
    icon: Heart,
    title: 'Our Values',
    description: 'Innovation, inclusivity, and excellence drive everything we do at SKILLX.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-primary-600 dark:text-primary-400 uppercase tracking-wider">
            About Us
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-surface-900 dark:text-white">
            Transforming Language Learning
          </h2>
          <p className="mt-4 text-surface-500 dark:text-surface-400 max-w-2xl mx-auto">
            We are on a mission to make language learning accessible to everyone through the power of AI.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass rounded-xl p-6 text-center"
            >
              <p className="text-2xl sm:text-3xl font-bold text-gradient mb-1">{stat.value}</p>
              <p className="text-sm text-surface-500 dark:text-surface-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((value) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 text-center"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 p-3 mx-auto mb-5 shadow-lg">
                <value.icon className="w-full h-full text-white" />
              </div>
              <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">{value.title}</h3>
              <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
