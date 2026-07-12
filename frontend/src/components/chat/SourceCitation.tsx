import React from 'react';

interface SourceCitationProps {
  source: {
    title: string;
    section?: string;
    url?: string;
  };
}

const SourceCitation: React.FC<SourceCitationProps> = ({ source }) => {
  return (
    <div className="flex items-center gap-1.5 text-xs text-indigo-600 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-lg">
      <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      <span className="font-medium">{source.title}</span>
      {source.section && <span className="text-indigo-400">§ {source.section}</span>}
    </div>
  );
};

export default SourceCitation;
