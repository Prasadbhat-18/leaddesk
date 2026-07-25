import api from '../utils/axios';
import { ApiResponse, User, LeadFormData } from '../types';

export const authService = {
  async login(email: string, password: string): Promise<ApiResponse<User>> {
    const response = await api.post<ApiResponse<User>>('/auth/login', { email, password });
    return response.data;
  },

  async logout(): Promise<ApiResponse<void>> {
    const response = await api.post<ApiResponse<void>>('/auth/logout');
    return response.data;
  },

  async getMe(): Promise<ApiResponse<User>> {
    const response = await api.get<ApiResponse<User>>('/auth/me');
    return response.data;
  }
};
