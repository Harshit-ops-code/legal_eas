import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

interface BenefitsAlertProps {
  count: number;
  highValue?: string;
}

const BenefitsAlert: React.FC<BenefitsAlertProps> = ({ count, highValue }) => {
  if (count === 0) return null;

  return (
    <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-4 text-white">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">🏛️</span>
            <span className="font-bold text-lg">{count} Benefits Available</span>
          </div>
          {highValue && (
            <p className="text-green-100 text-sm">Top benefit: {highValue}</p>
          )}
        </div>
        <Link
          to={ROUTES.BENEFITS}
          className="bg-white/20 hover:bg-white/30 text-white text-sm font-medium px-3 py-1.5 rounded-xl transition-colors"
        >
          View All
        </Link>
      </div>
    </div>
  );
};

export default BenefitsAlert;
