import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useLeads } from '../hooks/useLeads';
import { StatCard } from '../components/admin/StatCard';
import { LeadTable } from '../components/admin/LeadTable';
import { AnalyticsOverview } from '../components/admin/AnalyticsOverview';
import { LogoutModal } from '../components/admin/LogoutModal';
import { Toast } from '../components/common/Toast';
import { StatCardSkeleton } from '../components/common/LoadingSkeleton';
import {
  Inbox,
  UserCheck,
  CheckCircle2,
  ListFilter,
  Search,
  Download,
  LogOut,
  Sparkles,
  RefreshCw,
  Clock,
  Layers,
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const { user, logout } = useAuth();
  const {
    leads,
    stats,
    recentActivity,
    pagination,
    loading,
    error,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    page,
    setPage,
    updateStatus,
    exportCSV,
    refreshLeads,
  } = useLeads();

  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handleUpdateStatusWrapper = async (id: string, status: any) => {
    try {
      await updateStatus(id, status);
      setToast({ message: `Status updated to ${status}`, type: 'success' });
    } catch (err: any) {
      setToast({ message: err.message || 'Failed to update status', type: 'error' });
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Toast Notification */}
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}

      {/* Logout Modal */}
      <LogoutModal
        isOpen={logoutModalOpen}
        onClose={() => setLogoutModalOpen(false)}
        onConfirm={logout}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Top Header & Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-md">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-brand-600 dark:text-brand-400 mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Admin Management Hub</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Welcome back, {user?.name || 'Administrator'}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Manage incoming lead enquiries, monitor pipeline status, and track growth metrics.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Refresh */}
            <button
              onClick={() => refreshLeads()}
              aria-label="Refresh data"
              className="p-3 rounded-2xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>

            {/* CSV Export */}
            <button
              onClick={exportCSV}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 hover:border-brand-500 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-xs font-bold shadow-sm hover:shadow transition-all"
            >
              <Download className="w-4 h-4 text-brand-600 dark:text-brand-400" />
              <span>Export CSV</span>
            </button>

            {/* Logout */}
            <button
              onClick={() => setLogoutModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-100 transition-all"
            >
              <LogOut className="w-4 h-4 text-rose-600" />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* Top Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading && !leads.length ? (
            <>
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
            </>
          ) : (
            <>
              <StatCard
                title="Total Leads"
                value={stats.total}
                icon={<Layers className="w-5 h-5" />}
                trend="All Time"
                color="blue"
              />
              <StatCard
                title="New Leads"
                value={stats.newLeads}
                icon={<Clock className="w-5 h-5" />}
                trend="Action Required"
                color="amber"
              />
              <StatCard
                title="Contacted Leads"
                value={stats.contactedLeads}
                icon={<UserCheck className="w-5 h-5" />}
                trend="In Progress"
                color="purple"
              />
              <StatCard
                title="Closed Deals"
                value={stats.closedLeads}
                icon={<CheckCircle2 className="w-5 h-5" />}
                trend="Converted"
                color="emerald"
              />
            </>
          )}
        </div>

        {/* Dashboard Analytics Section */}
        <AnalyticsOverview stats={stats} recentActivity={recentActivity} />

        {/* Controls Bar: Search & Status Filter */}
        <div className="glass-panel p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Real-time Debounced Search */}
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              id="admin-search-input"
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search leads by name or email..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm outline-none focus:border-brand-500 transition-all"
            />
          </div>

          {/* Status Filter Tabs */}
          <div className="flex items-center gap-1.5 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-2 flex items-center gap-1 shrink-0">
              <ListFilter className="w-3.5 h-3.5" />
              Filter:
            </span>
            {['', 'New', 'Contacted', 'Closed'].map((statusOption) => (
              <button
                key={statusOption}
                onClick={() => {
                  setStatusFilter(statusOption);
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  statusFilter === statusOption
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                }`}
              >
                {statusOption === '' ? 'All Statuses' : statusOption}
              </button>
            ))}
          </div>

        </div>

        {/* Lead Table */}
        <LeadTable
          leads={leads}
          loading={loading}
          onUpdateStatus={handleUpdateStatusWrapper}
          pagination={pagination}
          onPageChange={(newPage) => setPage(newPage)}
        />

      </div>
    </div>
  );
};
