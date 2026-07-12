import React from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { formatDate } from '../utils/formatDate';

const mockDocuments = [
  { id: '1', name: 'Rental Agreement - Koramangala.pdf', type: 'PDF', size: '1.2 MB', uploadedAt: '2024-11-01', expiry: '2025-11-01', tags: ['Rental', 'Active'] },
  { id: '2', name: 'Employment Contract - TechCorp.pdf', type: 'PDF', size: '840 KB', uploadedAt: '2024-09-15', expiry: null, tags: ['Employment'] },
  { id: '3', name: 'Aadhar Card Scan.pdf', type: 'PDF', size: '320 KB', uploadedAt: '2024-07-20', expiry: null, tags: ['Identity'] },
];

const LegalVault: React.FC = () => {
  return (
    <PageWrapper title="Legal Vault 🔒">
      <div className="max-w-3xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">{mockDocuments.length} documents stored</p>
          <Button size="sm">+ Upload Document</Button>
        </div>
        <div className="space-y-3">
          {mockDocuments.map((doc) => (
            <div key={doc.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4">
              <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-lg">📄</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">{doc.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {doc.size} • Uploaded {formatDate(doc.uploadedAt)}
                  {doc.expiry && ` • Expires ${formatDate(doc.expiry)}`}
                </p>
                <div className="flex gap-1.5 mt-2">
                  {doc.tags.map((tag) => <Badge key={tag} size="sm">{tag}</Badge>)}
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button className="text-xs text-indigo-600 hover:underline">Download</button>
                <button className="text-xs text-red-500 hover:underline">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
};

export default LegalVault;
