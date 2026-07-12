import api from './api';
import { Lawyer } from '../types/lawyer';

export const lawyerService = {
  list: async (params?: { specialization?: string; minRating?: number }): Promise<Lawyer[]> => {
    const { data } = await api.get('/lawyers', { params });
    return data;
  },

  getById: async (id: string): Promise<Lawyer> => {
    const { data } = await api.get(`/lawyers/${id}`);
    return data;
  },

  book: async (lawyerId: string, date: string, time: string) => {
    const { data } = await api.post(`/lawyers/${lawyerId}/book`, { date, time });
    return data;
  },

  getAvailability: async (lawyerId: string) => {
    const { data } = await api.get(`/lawyers/${lawyerId}/availability`);
    return data;
  },
};
