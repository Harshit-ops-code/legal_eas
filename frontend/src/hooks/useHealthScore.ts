import { useState, useEffect } from 'react';
import api from '../services/api';

export const useHealthScore = () => {
  const [score, setScore] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchScore = async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/health/score');
        setScore(data.score);
      } finally {
        setLoading(false);
      }
    };
    fetchScore();
  }, []);

  return { score, loading };
};
