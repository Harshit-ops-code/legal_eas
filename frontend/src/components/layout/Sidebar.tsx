import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

const navItems = [
  { label: 'Dashboard', icon: '🏠', path: ROUTES.DASHBOARD },
  { label: 'AI Chat', icon: '💬', path: ROUTES.CHAT },
  { label: 'Contracts', icon: '📄', path: ROUTES.CONTRACTS },
  { label: 'Documents', icon: '📝', path: ROUTES.DOCUMENTS },
  { label: 'Vault', icon: '🔒', path: ROUTES.VAULT },
  { label: 'Benefits', icon: '🏛️', path: ROUTES.BENEFITS },
  { label: 'Lawyers', icon: '⚖️', path: ROUTES.LAWYERS },
  { label: 'Health', icon: '❤️', path: ROUTES.HEALTH },
  { label: 'Settings', icon: '⚙️', path: ROUTES.SETTINGS },
];

const Sidebar: React.FC = () => {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`hidden md:flex flex-col bg-white border-r border-gray-100 h-screen sticky top-0 transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-60'
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-gray-100">
        <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
          <span className="text-white text-lg">⚖️</span>
        </div>
        {!collapsed && (
          <span className="text-xl font-bold text-indigo-700 tracking-tight">Juris</span>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                ${isActive
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              title={collapsed ? item.label : undefined}
            >
              <span className="text-lg flex-shrink-0">{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="px-3 py-4 border-t border-gray-100">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-2 rounded-xl text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-colors"
          aria-label="Toggle sidebar"
        >
          <span className="text-lg">{collapsed ? '→' : '←'}</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
