import React from 'react';
import { LeadStats, Lead } from '../../types';
import { TrendingUp, Activity, Clock, CheckCircle2 } from 'lucide-react';

interface AnalyticsOverviewProps {
  stats: LeadStats;
  recentActivity: Lead[];
}

export const AnalyticsOverview: React.FC<AnalyticsOverviewProps> = ({ stats, recentActivity }) => {
  const getPercentage = (count: number) => {
    if (stats.total === 0) return 0;
    return Math.round((count / stats.total) * 100);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Distribution Progress Bars */}
      <div className="lg:col-span-2 p-6 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-brand-500" />
            Lead Status Distribution
          </h3>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
            Total: {stats.total}
          </span>
        </div>

        <div className="space-y-5">
          {/* New */}
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1.5">
              <span className="text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                New Enquiries ({stats.newLeads})
              </span>
              <span className="text-slate-500">{getPercentage(stats.newLeads)}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-full transition-all duration-500"
                style={{ width: `${getPercentage(stats.newLeads)}%` }}
              />
            </div>
          </div>

          {/* Contacted */}
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1.5">
              <span className="text-blue-700 dark:text-blue-300 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                Contacted ({stats.contactedLeads})
              </span>
              <span className="text-slate-500">{getPercentage(stats.contactedLeads)}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${getPercentage(stats.contactedLeads)}%` }}
              />
            </div>
          </div>

          {/* Closed */}
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1.5">
              <span className="text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Closed Deals ({stats.closedLeads})
              </span>
              <span className="text-slate-500">{getPercentage(stats.closedLeads)}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${getPercentage(stats.closedLeads)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity List */}
      <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-indigo-500" />
          Recent Activity
        </h3>

        {recentActivity.length === 0 ? (
          <p className="text-xs text-slate-400 py-6 text-center">No recent submissions recorded.</p>
        ) : (
          <div className="space-y-3">
            {recentActivity.slice(0, 4).map((lead) => (
              <div
                key={lead._id}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">{lead.name}</p>
                  <p className="text-slate-500 text-[11px]">{lead.budget}</p>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    lead.status === 'New'
                      ? 'bg-amber-100 text-amber-800'
                      : lead.status === 'Contacted'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {lead.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
