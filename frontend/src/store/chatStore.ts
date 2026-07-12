import { create } from 'zustand';
import { Message } from '../types/chat';

interface ChatState {
  messages: Message[];
  isTyping: boolean;
  selectedAgent: string;
  addMessage: (msg: Omit<Message, 'id' | 'timestamp'>) => void;
  setTyping: (isTyping: boolean) => void;
  setSelectedAgent: (agentId: string) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  isTyping: false,
  selectedAgent: 'auto',

  addMessage: (msg) =>
    set((state) => ({
      messages: [
        ...state.messages,
        {
          ...msg,
          id: crypto.randomUUID(),
          timestamp: new Date().toISOString(),
        },
      ],
    })),

  setTyping: (isTyping) => set({ isTyping }),

  setSelectedAgent: (selectedAgent) => set({ selectedAgent }),

  clearMessages: () => set({ messages: [] }),
}));
