import { useState, useEffect, useCallback } from 'react';
import { Lead, LeadStats, PaginationMeta, LeadStatus } from '../types';
import { leadService } from '../services/leadService';
import { useDebounce } from './useDebounce';

export const useLeads = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [stats, setStats] = useState<LeadStats>({
    total: 0,
    newLeads: 0,
    contactedLeads: 0,
    closedLeads: 0,
  });
  const [recentActivity, setRecentActivity] = useState<Lead[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({
    total: 0,
    page: 1,
    pages: 1,
    limit: 10,
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Search & Filter state
  const [search, setSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [page, setPage] = useState<number>(1);

  const debouncedSearch = useDebounce(search, 350);

  // Fetch Stats & Recent Activity
  const fetchStats = useCallback(async () => {
    try {
      const response = await leadService.getLeadStats();
      if (response.success) {
        if (response.stats) setStats(response.stats);
        if (response.recentActivity) setRecentActivity(response.recentActivity);
      }
    } catch (err) {
      console.error('Failed to fetch dashboard statistics:', err);
    }
  }, []);

  // Fetch Leads list
  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await leadService.getLeads({
        search: debouncedSearch,
        status: statusFilter,
        page,
        limit: 10,
      });

      if (response.success && response.data) {
        setLeads(response.data);
        if (response.pagination) setPagination(response.pagination);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load leads');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, statusFilter, page]);

  useEffect(() => {
    fetchLeads();
    fetchStats();
  }, [fetchLeads, fetchStats]);

  // Handle lead status change in real time
  const handleUpdateStatus = async (id: string, newStatus: LeadStatus) => {
    setLeads((prev) =>
      prev.map((lead) => (lead._id === id ? { ...lead, status: newStatus } : lead))
    );

    try {
      await leadService.updateLeadStatus(id, newStatus);
      fetchStats();
    } catch (err: any) {
      fetchLeads();
      throw new Error(err.response?.data?.message || 'Failed to update status');
    }
  };

  // Robust CSV Download helper with UTF-8 BOM for Excel/Numbers compatibility
  const handleExportCSV = async () => {
    try {
      const rawBlob = await leadService.exportCSV();
      
      // UTF-8 BOM preamble so Excel renders £ and currency characters perfectly
      const bom = new Uint8Array([0xef, 0xbb, 0xbf]);
      const csvBlob = new Blob([bom, rawBlob], { type: 'text/csv;charset=utf-8;' });

      const url = window.URL.createObjectURL(csvBlob);
      const link = document.createElement('a');
      link.href = url;
      const dateStr = new Date().toISOString().split('T')[0];
      link.setAttribute('download', `LeadDesk_Leads_${dateStr}.csv`);
      
      document.body.appendChild(link);
      link.click();
      
      setTimeout(() => {
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      }, 100);
    } catch (err: any) {
      console.error('CSV export error:', err);
      alert(err.message || 'Failed to export CSV. Please try again.');
    }
  };

  return {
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
    updateStatus: handleUpdateStatus,
    exportCSV: handleExportCSV,
    refreshLeads: fetchLeads,
  };
};
