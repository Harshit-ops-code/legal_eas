import React from 'react';
import { useChatStore } from '../../store/chatStore';
import { AGENTS } from '../../constants/agents';

const AgentSelector: React.FC = () => {
  const { selectedAgent, setSelectedAgent } = useChatStore();

  return (
    <div className="px-4 py-3 border-b border-gray-100 bg-white">
      <p className="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wide">
        Select Legal Expert
      </p>
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {AGENTS.map((agent) => (
          <button
            key={agent.id}
            onClick={() => setSelectedAgent(agent.id)}
            className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
              selectedAgent === agent.id
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
            }`}
          >
            <span>{agent.emoji}</span>
            <span>{agent.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default AgentSelector;
