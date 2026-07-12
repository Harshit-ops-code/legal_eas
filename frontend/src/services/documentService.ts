import api from './api';

export const documentService = {
  generate: async (templateId: string, fields: Record<string, string>) => {
    const { data } = await api.post('/documents/generate', { templateId, fields });
    return data as { downloadUrl: string };
  },

  getTemplates: async () => {
    const { data } = await api.get('/documents/templates');
    return data;
  },
};
