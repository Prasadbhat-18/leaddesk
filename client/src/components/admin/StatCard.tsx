import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  trend?: string;
  color: 'blue' | 'emerald' | 'amber' | 'purple';
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon, trend, color }) => {
  const colorMap = {
    blue: {
      bg: 'bg-brand-50 dark:bg-brand-950/50',
      border: 'border-brand-200 dark:border-brand-800/60',
      iconBg: 'bg-brand-500 text-white',
      text: 'text-brand-600 dark:text-brand-400',
    },
    amber: {
      bg: 'bg-amber-50 dark:bg-amber-950/50',
      border: 'border-amber-200 dark:border-amber-800/60',
      iconBg: 'bg-amber-500 text-white',
      text: 'text-amber-600 dark:text-amber-400',
    },
    emerald: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/50',
      border: 'border-emerald-200 dark:border-emerald-800/60',
      iconBg: 'bg-emerald-500 text-white',
      text: 'text-emerald-600 dark:text-emerald-400',
    },
    purple: {
      bg: 'bg-purple-50 dark:bg-purple-950/50',
      border: 'border-purple-200 dark:border-purple-800/60',
      iconBg: 'bg-purple-500 text-white',
      text: 'text-purple-600 dark:text-purple-400',
    },
  };

  const current = colorMap[color];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`p-6 rounded-2xl border ${current.border} ${current.bg} shadow-sm backdrop-blur-sm transition-all duration-300`}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">
          {title}
        </span>
        <div className={`p-3 rounded-xl ${current.iconBg} shadow-md`}>
          {icon}
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <span className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {value.toLocaleString()}
        </span>
        {trend && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${current.bg} ${current.text} border ${current.border}`}>
            {trend}
          </span>
        )}
      </div>
    </motion.div>
  );
};
