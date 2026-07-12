import React from 'react';

interface ClauseExplainerProps {
  clauseTitle: string;
  explanation: string;
  isLoading?: boolean;
  onClose: () => void;
}

const ClauseExplainer: React.FC<ClauseExplainerProps> = ({
  clauseTitle,
  explanation,
  isLoading = false,
  onClose,
}) => {
  return (
    <div className="fixed inset-y-0 right-0 w-80 bg-white border-l border-gray-100 shadow-xl z-40 flex flex-col">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div>
          <p className="text-xs text-gray-400 mb-0.5">Simplified Explanation</p>
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-1">{clauseTitle}</h3>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Close explainer"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-5">
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse h-4 bg-gray-200 rounded-md" />
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-700 leading-relaxed">{explanation}</p>
        )}
      </div>
    </div>
  );
};

export default ClauseExplainer;
