import api from './api';
import { Benefit } from '../types/benefit';

export const benefitsService = {
  getEligible: async (): Promise<Benefit[]> => {
    const { data } = await api.get('/benefits/eligible');
    return data;
  },

  getAll: async (): Promise<Benefit[]> => {
    const { data } = await api.get('/benefits');
    return data;
  },

  apply: async (benefitId: string) => {
    const { data } = await api.post(`/benefits/${benefitId}/apply`);
    return data;
  },
};
