import React, { useState } from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import Button from '../components/ui/Button';

const TEMPLATES = [
  { id: 'consumer_complaint', label: 'Consumer Complaint', icon: '🛒', desc: 'File against defective products or poor service' },
  { id: 'police_complaint', label: 'Police Complaint', icon: '👮', desc: 'Report a crime or file an FIR application' },
  { id: 'rti_request', label: 'RTI Request', icon: '📋', desc: 'Request information from a government body' },
  { id: 'legal_notice', label: 'Legal Notice', icon: '⚖️', desc: 'Send a formal legal notice to a party' },
  { id: 'affidavit', label: 'Affidavit', icon: '📜', desc: 'Create a sworn statement document' },
  { id: 'rental_agreement', label: 'Rental Agreement', icon: '🏠', desc: 'Draft a residential rental agreement' },
];

const DocumentGen: React.FC = () => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <PageWrapper title="Document Generator">
      <div className="max-w-3xl mx-auto space-y-6">
        <p className="text-gray-500 text-sm">
          Generate legally-compliant documents in minutes. Fill out a simple form and download as PDF or Word.
        </p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelected(t.id)}
              className={`text-left p-4 rounded-2xl border transition-all duration-200 ${
                selected === t.id
                  ? 'border-indigo-500 bg-indigo-50'
                  : 'border-gray-100 bg-white hover:border-indigo-200 hover:shadow-sm'
              }`}
            >
              <span className="text-3xl block mb-2">{t.icon}</span>
              <h3 className="text-sm font-semibold text-gray-900">{t.label}</h3>
              <p className="text-xs text-gray-400 mt-1">{t.desc}</p>
            </button>
          ))}
        </div>
        <Button
          className="w-full sm:w-auto"
          size="lg"
          disabled={!selected}
        >
          Generate Document →
        </Button>
      </div>
    </PageWrapper>
  );
};

export default DocumentGen;
