import React from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const mockBenefits = [
  { id: '1', name: 'PM Awas Yojana (Urban)', ministry: 'Housing & Urban Affairs', amount: '₹2.5 Lakh subsidy', eligible: true, category: 'Housing' },
  { id: '2', name: 'Ayushman Bharat', ministry: 'Health & Family Welfare', amount: '₹5 Lakh/year health cover', eligible: true, category: 'Health' },
  { id: '3', name: 'PM Garib Kalyan Anna Yojana', ministry: 'Consumer Affairs', amount: '5 kg free ration/month', eligible: true, category: 'Food' },
  { id: '4', name: 'Startup India Scheme', ministry: 'Commerce & Industry', amount: 'Tax exemption + funding', eligible: false, category: 'Business' },
];

const GovtBenefits: React.FC = () => {
  return (
    <PageWrapper title="Government Benefits 🏛️">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-green-50 border border-green-100 rounded-2xl p-4 text-sm text-green-800">
          ✅ Based on your profile, you are eligible for <strong>{mockBenefits.filter((b) => b.eligible).length}</strong> government schemes.
        </div>
        <div className="space-y-3">
          {mockBenefits.map((benefit) => (
            <div key={benefit.id} className={`bg-white rounded-2xl border p-4 flex items-start justify-between gap-4 ${
              !benefit.eligible ? 'opacity-50' : 'border-gray-100'
            }`}>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-semibold text-gray-900">{benefit.name}</h3>
                  <Badge variant={benefit.eligible ? 'success' : 'default'} size="sm">
                    {benefit.eligible ? 'Eligible' : 'Not Eligible'}
                  </Badge>
                </div>
                <p className="text-xs text-gray-500">{benefit.ministry}</p>
                <p className="text-sm font-medium text-indigo-700 mt-1">{benefit.amount}</p>
                <Badge size="sm" className="mt-2">{benefit.category}</Badge>
              </div>
              {benefit.eligible && (
                <Button size="sm" variant="secondary">Apply Now</Button>
              )}
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
};

export default GovtBenefits;
