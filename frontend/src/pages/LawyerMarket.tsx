import React, { useState } from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import LawyerCard from '../components/lawyers/LawyerCard';
import LawyerFilter from '../components/lawyers/LawyerFilter';
import Input from '../components/ui/Input';

const mockLawyers = [
  { id: '1', name: 'Adv. Priya Mehta', specialization: 'Consumer & Civil Law', areas: ['Consumer Rights', 'Civil Disputes', 'RTI'], rating: 4.8, reviewCount: 124, consultationFee: 499, verified: true },
  { id: '2', name: 'Adv. Rajesh Kumar', specialization: 'Criminal Defense', areas: ['Criminal Law', 'Bail', 'FIR'], rating: 4.6, reviewCount: 89, consultationFee: 799, verified: true },
  { id: '3', name: 'Adv. Anita Singh', specialization: 'Family & Property Law', areas: ['Divorce', 'Property', 'Will'], rating: 4.9, reviewCount: 203, consultationFee: 599, verified: false },
];

const LawyerMarket: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedSpec, setSelectedSpec] = useState('All');
  const [minRating, setMinRating] = useState(4);

  const filtered = mockLawyers.filter((l) => {
    const matchSearch = l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.specialization.toLowerCase().includes(search.toLowerCase());
    const matchSpec = selectedSpec === 'All' || l.areas.some((a) => a.includes(selectedSpec));
    const matchRating = l.rating >= minRating;
    return matchSearch && matchSpec && matchRating;
  });

  return (
    <PageWrapper title="Find a Lawyer ⚖️">
      <div className="max-w-4xl mx-auto space-y-6">
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or specialization…"
          leftIcon={<span>🔍</span>}
          id="lawyer-search"
        />
        <LawyerFilter
          selected={selectedSpec}
          onChange={setSelectedSpec}
          minRating={minRating}
          onRatingChange={setMinRating}
        />
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((l) => (
            <LawyerCard key={l.id} lawyer={l as any} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-gray-400 py-12">No lawyers found matching your filters.</p>
        )}
      </div>
    </PageWrapper>
  );
};

export default LawyerMarket;
