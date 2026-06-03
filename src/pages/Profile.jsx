import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Camera, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { useAuth } from '../hooks/useAuth';

export default function Profile() {
  const { user } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: '',
      bio: '',
    },
  });

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 1000));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-surface-900 dark:text-white">Profile</h2>
        <p className="text-surface-500 dark:text-surface-400 mt-1">Manage your personal information.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <GlassCard className="text-center">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white text-3xl font-bold mx-auto">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <button className="absolute bottom-0 right-0 p-1.5 rounded-full bg-primary-600 text-white shadow-lg hover:bg-primary-700 transition-colors cursor-pointer">
                <Camera size={14} />
              </button>
            </div>
            <h3 className="text-lg font-semibold text-surface-900 dark:text-white">{user?.name || 'User'}</h3>
            <p className="text-sm text-surface-500 dark:text-surface-400 mb-4">{user?.email || 'user@skillx.com'}</p>

            <div className="space-y-3 text-left">
              <div className="flex items-center gap-2 text-sm text-surface-500 dark:text-surface-400">
                <Mail size={14} />
                {user?.email || 'user@skillx.com'}
              </div>
              <div className="flex items-center gap-2 text-sm text-surface-500 dark:text-surface-400">
                <Calendar size={14} />
                Joined January 2024
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="lg:col-span-2">
          <GlassCard>
            <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-6">Edit Profile</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Full Name</label>
                  <input
                    {...register('name', { required: 'Name is required' })}
                    className="w-full px-4 py-2.5 rounded-lg bg-white dark:bg-dark-800 border border-surface-200 dark:border-surface-700 text-surface-900 dark:text-white placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Email</label>
                  <input
                    {...register('email', { required: 'Email is required' })}
                    className="w-full px-4 py-2.5 rounded-lg bg-white dark:bg-dark-800 border border-surface-200 dark:border-surface-700 text-surface-900 dark:text-white placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Phone</label>
                <input
                  {...register('phone')}
                  className="w-full px-4 py-2.5 rounded-lg bg-white dark:bg-dark-800 border border-surface-200 dark:border-surface-700 text-surface-900 dark:text-white placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Bio</label>
                <textarea
                  {...register('bio')}
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-lg bg-white dark:bg-dark-800 border border-surface-200 dark:border-surface-700 text-surface-900 dark:text-white placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all resize-none"
                  placeholder="Tell us about yourself..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 disabled:opacity-60 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                {isSubmitting ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
