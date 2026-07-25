import React from 'react';
import { CheckCircle2, Zap, Server, Lock, BarChart3, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export const WhyUsSection: React.FC = () => {
  const points = [
    {
      title: 'Zero Latency Pipeline',
      description: 'Instant submission processing and real-time MongoDB Atlas synchronization.',
      icon: <Zap className="w-5 h-5 text-amber-500" />
    },
    {
      title: 'Double Validation Layer',
      description: 'Strict frontend Zod validation mirrored by backend Express-validator checks.',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />
    },
    {
      title: 'HTTP-Only Auth Security',
      description: 'Protected against XSS & CSRF attacks with modern JWT cookie credentials.',
      icon: <Lock className="w-5 h-5 text-indigo-500" />
    },
    {
      title: 'Real-Time Admin Search',
      description: 'Debounced multi-field searching for instant lead discovery across thousands of entries.',
      icon: <BarChart3 className="w-5 h-5 text-brand-500" />
    },
  ];

  return (
    <section id="why-us" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Content */}
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
              Why LeadDesk Mini?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Built with Production-Ready Engineering Standards
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              We replace sloppy spreadsheets and lost emails with a structured, high-conversion lead intake engine designed for modern business operations.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {points.map((point) => (
                <div key={point.title} className="flex gap-3">
                  <div className="mt-1 p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 shrink-0">
                    {point.icon}
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-slate-900 dark:text-white">
                      {point.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-normal">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual Stats Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel rounded-3xl p-8 lg:p-10 relative overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-xl"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-bl-full pointer-events-none" />

            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 text-brand-500" />
              Pipeline Efficiency Metrics
            </h3>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span className="text-slate-700 dark:text-slate-300">Enquiry Response Rate</span>
                  <span className="text-brand-600 dark:text-brand-400 font-bold">99.4%</span>
                </div>
                <div className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full w-[99.4%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span className="text-slate-700 dark:text-slate-300">Lead Conversion Velocity</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">3.2x Faster</span>
                </div>
                <div className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-600 to-teal-400 rounded-full w-[85%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span className="text-slate-700 dark:text-slate-300">Client Satisfaction Score</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-bold">4.9 / 5.0</span>
                </div>
                <div className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-indigo-600 to-purple-400 rounded-full w-[98%]" />
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 rounded-xl bg-brand-50/70 dark:bg-brand-950/40 border border-brand-200/60 dark:border-brand-800/60 text-xs text-brand-800 dark:text-brand-200 flex items-center justify-between">
              <span>Ready to transform your enquiry handling?</span>
              <a href="#lead-form" className="font-bold underline hover:text-brand-600">
                Submit Form &rarr;
              </a>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
