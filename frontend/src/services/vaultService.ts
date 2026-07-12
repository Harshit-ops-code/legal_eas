import api from './api';

export const vaultService = {
  list: async () => {
    const { data } = await api.get('/vault/documents');
    return data;
  },

  upload: async (file: File, tags: string[]) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('tags', JSON.stringify(tags));
    const { data } = await api.post('/vault/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  delete: async (id: string) => {
    await api.delete(`/vault/documents/${id}`);
  },

  download: async (id: string) => {
    const { data } = await api.get(`/vault/documents/${id}/download`, {
      responseType: 'blob',
    });
    return data;
  },
};
