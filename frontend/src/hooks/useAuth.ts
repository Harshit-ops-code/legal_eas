import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

export const useAuth = () => {
  const store = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    store.initialize();
  }, []);

  const requireAuth = () => {
    if (!store.user) navigate(ROUTES.LOGIN);
  };

  return { ...store, requireAuth };
};
