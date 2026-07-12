import React from 'react';
import { formatDate } from '../../utils/formatDate';

interface Deadline {
  id: string;
  title: string;
  dueDate: string;
  type: 'court' | 'document' | 'payment' | 'renewal';
  urgent: boolean;
}

interface DeadlineCardProps {
  deadline: Deadline;
}

const typeIcons: Record<string, string> = {
  court: '⚖️',
  document: '📄',
  payment: '💰',
  renewal: '🔄',
};

const DeadlineCard: React.FC<DeadlineCardProps> = ({ deadline }) => {
  const daysUntil = Math.ceil(
    (new Date(deadline.dueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-xl border ${
        deadline.urgent
          ? 'border-red-200 bg-red-50'
          : 'border-gray-100 bg-white'
      }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
        deadline.urgent ? 'bg-red-100' : 'bg-gray-100'
      }`}>
        <span className="text-lg">{typeIcons[deadline.type]}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{deadline.title}</p>
        <p className="text-xs text-gray-500">{formatDate(deadline.dueDate)}</p>
      </div>
      <div className={`text-xs font-bold px-2 py-1 rounded-lg ${
        daysUntil <= 3
          ? 'bg-red-100 text-red-700'
          : daysUntil <= 7
          ? 'bg-amber-100 text-amber-700'
          : 'bg-gray-100 text-gray-600'
      }`}>
        {daysUntil}d
      </div>
    </div>
  );
};

export default DeadlineCard;
