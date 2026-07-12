import api from './api';

export const chatService = {
  send: async (payload: { content: string; agentId: string }) => {
    const { data } = await api.post('/chat/send', payload);
    return data as { message: string; sources: any[] };
  },

  getHistory: async (sessionId: string) => {
    const { data } = await api.get(`/chat/history/${sessionId}`);
    return data;
  },
};
