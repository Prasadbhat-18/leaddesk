import React from 'react';
import { Inbox, Gauge, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: <Inbox className="w-7 h-7 text-brand-500" />,
      title: 'Lead Collection',
      description: 'Capture detailed client enquiry submissions with real-time field validations, budget range classifications, and instant message logging.',
      badge: 'Automated Capture',
      accent: 'from-brand-500/10 to-blue-500/5',
    },
    {
      icon: <Gauge className="w-7 h-7 text-cyan-500" />,
      title: 'Fast Dashboard',
      description: 'Monitor lead volume trends, track conversion statuses (New, Contacted, Closed), and perform debounced real-time searches instantly.',
      badge: 'Sub-second Speed',
      accent: 'from-cyan-500/10 to-teal-500/5',
    },
    {
      icon: <ShieldCheck className="w-7 h-7 text-indigo-500" />,
      title: 'Secure Management',
      description: 'Protect lead data with HTTP-Only cookie JWT session tokens, bcrypt password hashing, and role-based admin route controls.',
      badge: 'Bank-Grade Security',
      accent: 'from-indigo-500/10 to-purple-500/5',
    },
  ];

  return (
    <section id="features" className="py-20 relative bg-slate-100/50 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
            Engineered For Growth
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Everything you need to turn visitors into valuable clients
          </p>
          <p className="text-base text-slate-600 dark:text-slate-400">
            A high-performance pipeline architecture built for modern agencies, consultants, and service providers.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-3xl p-8 relative overflow-hidden group hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Background gradient blur */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />
              
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {feature.badge}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
