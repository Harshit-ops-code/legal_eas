import React from 'react';
import { Link } from 'react-router-dom';
import { Lawyer } from '../../types/lawyer';
import Badge from '../ui/Badge';
import { ROUTES } from '../../constants/routes';

interface LawyerCardProps {
  lawyer: Lawyer;
}

const LawyerCard: React.FC<LawyerCardProps> = ({ lawyer }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-xl bg-indigo-100 flex items-center justify-center flex-shrink-0 text-2xl">
          {lawyer.avatar ?? '👨‍⚖️'}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-base font-semibold text-gray-900">{lawyer.name}</h3>
            {lawyer.verified && (
              <span className="text-blue-500 text-sm" title="Verified">✓</span>
            )}
          </div>
          <p className="text-sm text-gray-500 mb-2">{lawyer.specialization}</p>
          <div className="flex flex-wrap gap-1.5">
            {lawyer.areas.slice(0, 3).map((area) => (
              <Badge key={area} variant="info" size="sm">{area}</Badge>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <span className="text-yellow-400">★</span>
          <span className="font-medium">{lawyer.rating}</span>
          <span className="text-gray-400">({lawyer.reviewCount})</span>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">Consultation from</p>
          <p className="text-sm font-bold text-gray-900">₹{lawyer.consultationFee}</p>
        </div>
        <Link
          to={`${ROUTES.LAWYERS}/${lawyer.id}`}
          className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-medium rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Book
        </Link>
      </div>
    </div>
  );
};

export default LawyerCard;
