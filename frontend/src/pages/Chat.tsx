import React from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import ChatWindow from '../components/chat/ChatWindow';

const Chat: React.FC = () => {
  return (
    <PageWrapper>
      <div className="h-[calc(100vh-9rem)] bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col">
        <ChatWindow />
      </div>
    </PageWrapper>
  );
};

export default Chat;
