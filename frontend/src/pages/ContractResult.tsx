import React from 'react';
import { useParams } from 'react-router-dom';
import PageWrapper from '../components/layout/PageWrapper';
import RiskScoreRing from '../components/contracts/RiskScoreRing';
import ClauseCard from '../components/contracts/ClauseCard';
import ClauseExplainer from '../components/contracts/ClauseExplainer';

const mockClauses = [
  { id: '1', title: 'Termination Without Notice', content: 'The employer may terminate this agreement without any prior notice at their sole discretion.', risk: 'high' as const, page: 3 },
  { id: '2', title: 'Non-Compete Clause', content: 'Employee shall not engage in any competing business for 2 years after termination.', risk: 'medium' as const, page: 5 },
  { id: '3', title: 'Leave Entitlement', content: 'Employee is entitled to 21 days of paid leave per annum as per company policy.', risk: 'low' as const, page: 2 },
];

const ContractResult: React.FC = () => {
  const { id: _id } = useParams<{ id: string }>();
  const [explainClause, setExplainClause] = React.useState<{ id: string; title: string } | null>(null);

  return (
    <PageWrapper title="Contract Analysis">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Summary */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-8">
          <RiskScoreRing score={65} />
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-1">Employment Contract</h2>
            <p className="text-sm text-gray-500">Analyzed on {new Date().toLocaleDateString('en-IN')}</p>
            <div className="mt-3 space-y-1 text-sm text-gray-600">
              <p>📋 <strong>3</strong> clauses flagged for review</p>
              <p>⚠️ <strong>1</strong> high-risk clause found</p>
              <p>✅ <strong>8</strong> standard clauses found</p>
            </div>
          </div>
        </div>

        {/* Clauses */}
        <div>
          <h3 className="text-base font-semibold text-gray-900 mb-3">Flagged Clauses</h3>
          <div className="space-y-3">
            {mockClauses.map((clause) => (
              <ClauseCard
                key={clause.id}
                clause={clause}
                onExplain={(id) => {
                  const c = mockClauses.find((c) => c.id === id);
                  if (c) setExplainClause({ id: c.id, title: c.title });
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {explainClause && (
        <ClauseExplainer
          clauseTitle={explainClause.title}
          explanation="This clause allows your employer to fire you without any warning or severance. Under Indian labour law, this may conflict with the Industrial Disputes Act, which requires notice for certain categories of employees. You should negotiate for a minimum 30-day notice period."
          onClose={() => setExplainClause(null)}
        />
      )}
    </PageWrapper>
  );
};

export default ContractResult;
