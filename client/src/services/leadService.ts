import api from '../utils/axios';
import { ApiResponse, Lead, LeadFormData, LeadStatus, LeadStats } from '../types';

export const leadService = {
  async submitLead(leadData: LeadFormData): Promise<ApiResponse<Lead>> {
    const response = await api.post<ApiResponse<Lead>>('/leads', leadData);
    return response.data;
  },

  async getLeads(params?: {
    search?: string;
    status?: string;
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<Lead[]>> {
    const response = await api.get<ApiResponse<Lead[]>>('/leads', { params });
    return response.data;
  },

  async updateLeadStatus(id: string, status: LeadStatus): Promise<ApiResponse<Lead>> {
    const response = await api.patch<ApiResponse<Lead>>(`/leads/${id}`, { status });
    return response.data;
  },

  async getLeadStats(): Promise<ApiResponse<void>> {
    const response = await api.get<ApiResponse<void>>('/leads/stats');
    return response.data;
  },

  async exportCSV(): Promise<Blob> {
    const response = await api.get('/leads/export', {
      responseType: 'blob',
    });

    // Handle error payloads disguised as blobs
    if (response.data.type === 'application/json') {
      const text = await response.data.text();
      const json = JSON.parse(text);
      throw new Error(json.message || 'Failed to export CSV file');
    }

    return response.data;
  }
};
