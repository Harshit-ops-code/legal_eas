import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from './constants/routes';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Chat from './pages/Chat';
import ContractAnalyzer from './pages/ContractAnalyzer';
import ContractResult from './pages/ContractResult';
import DocumentGen from './pages/DocumentGen';
import LegalVault from './pages/LegalVault';
import GovtBenefits from './pages/GovtBenefits';
import LawyerMarket from './pages/LawyerMarket';
import LawyerProfile from './pages/LawyerProfile';
import LegalHealth from './pages/LegalHealth';
import Settings from './pages/Settings';
import { useAuthStore } from './store/authStore';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuthStore();
  if (!user) return <Navigate to={ROUTES.LOGIN} replace />;
  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path={ROUTES.HOME} element={<Landing />} />
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.SIGNUP} element={<Signup />} />

        {/* Onboarding */}
        <Route path={ROUTES.ONBOARDING} element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />

        {/* Protected App Routes */}
        <Route path={ROUTES.DASHBOARD} element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path={ROUTES.CHAT} element={<ProtectedRoute><Chat /></ProtectedRoute>} />
        <Route path={ROUTES.CONTRACTS} element={<ProtectedRoute><ContractAnalyzer /></ProtectedRoute>} />
        <Route path="/contracts/:id" element={<ProtectedRoute><ContractResult /></ProtectedRoute>} />
        <Route path={ROUTES.DOCUMENTS} element={<ProtectedRoute><DocumentGen /></ProtectedRoute>} />
        <Route path={ROUTES.VAULT} element={<ProtectedRoute><LegalVault /></ProtectedRoute>} />
        <Route path={ROUTES.BENEFITS} element={<ProtectedRoute><GovtBenefits /></ProtectedRoute>} />
        <Route path={ROUTES.LAWYERS} element={<ProtectedRoute><LawyerMarket /></ProtectedRoute>} />
        <Route path="/lawyers/:id" element={<ProtectedRoute><LawyerProfile /></ProtectedRoute>} />
        <Route path={ROUTES.HEALTH} element={<ProtectedRoute><LegalHealth /></ProtectedRoute>} />
        <Route path={ROUTES.SETTINGS} element={<ProtectedRoute><Settings /></ProtectedRoute>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
