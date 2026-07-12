import React, { useState } from 'react';
import Badge from '../ui/Badge';

interface Clause {
  id: string;
  title: string;
  content: string;
  risk: 'low' | 'medium' | 'high';
  page: number;
}

interface ClauseCardProps {
  clause: Clause;
  onExplain?: (clauseId: string) => void;
}

const riskVariant: Record<string, 'success' | 'warning' | 'danger'> = {
  low: 'success',
  medium: 'warning',
  high: 'danger',
};

const ClauseCard: React.FC<ClauseCardProps> = ({ clause, onExplain }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`rounded-xl border p-4 transition-colors ${
      clause.risk === 'high'
        ? 'border-red-200 bg-red-50/50'
        : clause.risk === 'medium'
        ? 'border-amber-200 bg-amber-50/50'
        : 'border-gray-100 bg-white'
    }`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <Badge variant={riskVariant[clause.risk]}>
              {clause.risk.charAt(0).toUpperCase() + clause.risk.slice(1)} Risk
            </Badge>
            <span className="text-xs text-gray-400">Page {clause.page}</span>
          </div>
          <h4 className="text-sm font-semibold text-gray-900">{clause.title}</h4>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-gray-400 hover:text-gray-600 flex-shrink-0"
          aria-label={expanded ? 'Collapse' : 'Expand'}
        >
          <svg className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
      {expanded && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-sm text-gray-600 leading-relaxed">{clause.content}</p>
          {onExplain && (
            <button
              onClick={() => onExplain(clause.id)}
              className="mt-3 text-xs font-medium text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
            >
              <span>💬</span> Explain in simple terms
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ClauseCard;
