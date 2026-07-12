import { useState, useEffect } from 'react';
import { benefitsService } from '../services/benefitsService';
import { Benefit } from '../types/benefit';

export const useBenefits = () => {
  const [benefits, setBenefits] = useState<Benefit[]>([]);
  const [loading, setLoading] = useState(false);
  const [eligibleCount, setEligibleCount] = useState(0);

  useEffect(() => {
    const fetchBenefits = async () => {
      setLoading(true);
      try {
        const data = await benefitsService.getEligible();
        setBenefits(data);
        setEligibleCount(data.filter((b) => b.eligible).length);
      } finally {
        setLoading(false);
      }
    };
    fetchBenefits();
  }, []);

  return { benefits, loading, eligibleCount };
};
