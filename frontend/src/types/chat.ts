export type MessageRole = 'user' | 'assistant' | 'system';

export interface Source {
  title: string;
  section?: string;
  url?: string;
}

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  sources?: Source[];
  agentId?: string;
}

export interface ChatSession {
  id: string;
  userId: string;
  agentId: string;
  messages: Message[];
  createdAt: string;
  updatedAt: string;
}
