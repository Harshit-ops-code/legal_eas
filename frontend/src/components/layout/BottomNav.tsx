import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

const bottomNavItems = [
  { label: 'Home', icon: '🏠', path: ROUTES.DASHBOARD },
  { label: 'Chat', icon: '💬', path: ROUTES.CHAT },
  { label: 'Contracts', icon: '📄', path: ROUTES.CONTRACTS },
  { label: 'Vault', icon: '🔒', path: ROUTES.VAULT },
  { label: 'More', icon: '☰', path: ROUTES.SETTINGS },
];

const BottomNav: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-gray-100 px-2 py-2 safe-area-inset-bottom">
      <div className="flex items-center justify-around">
        {bottomNavItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-colors ${
                isActive ? 'text-indigo-600' : 'text-gray-400'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
