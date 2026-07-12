import { useChatStore } from '../store/chatStore';
import { chatService } from '../services/chatService';

export const useChat = () => {
  const { addMessage, setTyping, selectedAgent } = useChatStore();

  const sendMessage = async (content: string) => {
    addMessage({ role: 'user', content });
    setTyping(true);

    try {
      const response = await chatService.send({ content, agentId: selectedAgent });
      addMessage({
        role: 'assistant',
        content: response.message,
        sources: response.sources,
      });
    } catch (err) {
      addMessage({
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
      });
    } finally {
      setTyping(false);
    }
  };

  return { sendMessage };
};
