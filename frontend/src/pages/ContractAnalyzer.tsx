import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../components/layout/PageWrapper';
import UploadZone from '../components/contracts/UploadZone';
import Spinner from '../components/ui/Spinner';
import { contractService } from '../services/contractService';
import { ROUTES } from '../constants/routes';

const ContractAnalyzer: React.FC = () => {
  const [isUploading, setIsUploading] = useState(false);
  const navigate = useNavigate();

  const handleFileAccepted = async (file: File) => {
    setIsUploading(true);
    try {
      const result = await contractService.analyze(file);
      navigate(`${ROUTES.CONTRACTS}/${result.id}`);
    } catch (err) {
      console.error(err);
      setIsUploading(false);
    }
  };

  return (
    <PageWrapper title="Contract Analyzer">
      <div className="max-w-2xl mx-auto space-y-6">
        <p className="text-gray-500 text-sm">
          Upload any contract (rent, employment, service) and get an AI-powered risk analysis in seconds.
        </p>
        {isUploading ? (
          <div className="flex flex-col items-center gap-4 py-16">
            <Spinner size="lg" />
            <p className="text-gray-600 font-medium">Analyzing your contract…</p>
            <p className="text-sm text-gray-400">This usually takes 10–30 seconds</p>
          </div>
        ) : (
          <UploadZone onFileAccepted={handleFileAccepted} />
        )}
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 text-sm text-indigo-700">
          <strong>🔒 Privacy:</strong> Your documents are processed securely and never stored without consent.
        </div>
      </div>
    </PageWrapper>
  );
};

export default ContractAnalyzer;
