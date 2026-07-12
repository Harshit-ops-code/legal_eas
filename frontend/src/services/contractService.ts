import api from './api';

export const contractService = {
  analyze: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await api.post('/contracts/analyze', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data as { id: string; riskScore: number; clauses: any[] };
  },

  getResult: async (id: string) => {
    const { data } = await api.get(`/contracts/${id}`);
    return data;
  },
};
