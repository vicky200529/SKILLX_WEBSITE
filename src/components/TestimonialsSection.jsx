import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Software Engineer',
    avatar: 'SJ',
    content: 'SKILLX transformed how I learn new languages. The AI-powered translation and interactive courses make it incredibly effective. I went from beginner to conversational in just 3 months!',
    rating: 5,
  },
  {
    name: 'Marcus Chen',
    role: 'Digital Nomad',
    avatar: 'MC',
    content: 'The real-time translation feature is a game-changer for my travels. I can communicate confidently in any country. The community features also helped me find language exchange partners.',
    rating: 5,
  },
  {
    name: 'Elena Rodriguez',
    role: 'Student',
    avatar: 'ER',
    content: 'As a linguistics student, SKILLX is invaluable. The progress tracking and AI suggestions help me stay on track. The platform is intuitive and the design is beautiful.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-20 lg:py-28">
      <div className="absolute inset-0 bg-surface-50/50 dark:bg-dark-900/50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-primary-600 dark:text-primary-400 uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-surface-900 dark:text-white">
            Loved by Learners Worldwide
          </h2>
          <p className="mt-4 text-surface-500 dark:text-surface-400 max-w-2xl mx-auto">
            Hear from our community of language learners and how SKILLX has transformed their journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl p-6 relative"
            >
              <Quote size={24} className="absolute top-4 right-4 text-primary-200 dark:text-primary-800" />
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm text-surface-600 dark:text-surface-300 leading-relaxed mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white text-sm font-medium">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-surface-900 dark:text-white">{testimonial.name}</p>
                  <p className="text-xs text-surface-500 dark:text-surface-400">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
