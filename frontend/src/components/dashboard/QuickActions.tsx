import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

const actions = [
  { label: 'AI Chat', icon: '💬', path: ROUTES.CHAT, color: 'bg-indigo-50 text-indigo-700' },
  { label: 'Analyze Contract', icon: '📄', path: ROUTES.CONTRACTS, color: 'bg-blue-50 text-blue-700' },
  { label: 'Find Lawyer', icon: '⚖️', path: ROUTES.LAWYERS, color: 'bg-purple-50 text-purple-700' },
  { label: 'Govt Benefits', icon: '🏛️', path: ROUTES.BENEFITS, color: 'bg-green-50 text-green-700' },
  { label: 'Generate Doc', icon: '📝', path: ROUTES.DOCUMENTS, color: 'bg-amber-50 text-amber-700' },
  { label: 'Legal Vault', icon: '🔒', path: ROUTES.VAULT, color: 'bg-rose-50 text-rose-700' },
];

const QuickActions: React.FC = () => {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
      {actions.map((action) => (
        <Link
          key={action.label}
          to={action.path}
          className={`flex flex-col items-center gap-2 p-3 rounded-2xl ${action.color} hover:shadow-md transition-all duration-200 hover:-translate-y-0.5`}
        >
          <span className="text-2xl">{action.icon}</span>
          <span className="text-xs font-medium text-center leading-tight">{action.label}</span>
        </Link>
      ))}
    </div>
  );
};

export default QuickActions;
