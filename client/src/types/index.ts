export type LeadStatus = 'New' | 'Contacted' | 'Closed';

export type BudgetRange = '₹50,000–₹2,00,000' | '₹2,00,000–₹5,00,000' | '₹5,00,000–₹10,00,000' | '₹10,00,000+';

export interface Lead {
  _id: string;
  name: string;
  email: string;
  budget: BudgetRange;
  message: string;
  status: LeadStatus;
  createdAt: string;
  updatedAt: string;
}

export interface LeadFormData {
  name: string;
  email: string;
  budget: BudgetRange;
  message: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LeadStats {
  total: number;
  newLeads: number;
  contactedLeads: number;
  closedLeads: number;
}

export interface PaginationMeta {
  total: number;
  page: number;
  pages: number;
  limit: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  user?: User;
  stats?: LeadStats;
  recentActivity?: Lead[];
  pagination?: PaginationMeta;
  errors?: Array<{ field: string; message: string }>;
}
