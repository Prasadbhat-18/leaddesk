import React from 'react';
import { Rocket, Heart, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-slate-950/50 backdrop-blur-md py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          
          {/* Left branding */}
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm">
            <div className="w-6 h-6 rounded-lg bg-brand-600 text-white flex items-center justify-center font-bold text-xs">
              LD
            </div>
            <span className="font-semibold text-slate-800 dark:text-slate-200">LeadDesk Mini</span>
            <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
          </div>

          {/* Mandatory Digital Heroes Link Requirement */}
          <div className="flex items-center gap-1.5 text-sm font-medium">
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800/60 text-brand-700 dark:text-brand-300 hover:text-brand-600 hover:border-brand-300 transition-all group"
            >
              <span>Built for Digital Heroes Training Task</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};
