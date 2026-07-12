import React from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import QuickActions from '../components/dashboard/QuickActions';
import BenefitsAlert from '../components/dashboard/BenefitsAlert';
import DeadlineCard from '../components/dashboard/DeadlineCard';
import RecentActivity from '../components/dashboard/RecentActivity';
import { useAuthStore } from '../store/authStore';

const mockDeadlines = [
  { id: '1', title: 'Rental Agreement Renewal', dueDate: '2024-12-20', type: 'renewal' as const, urgent: true },
  { id: '2', title: 'Consumer Complaint Filing', dueDate: '2024-12-28', type: 'document' as const, urgent: false },
];

const mockActivities = [
  { id: '1', action: 'Contract Analyzed', detail: 'Employment Contract - TechCorp.pdf', timestamp: new Date().toISOString(), icon: '📄' },
  { id: '2', action: 'AI Chat Session', detail: 'Discussed tenant rights in Delhi', timestamp: new Date().toISOString(), icon: '💬' },
];

const Dashboard: React.FC = () => {
  const { user } = useAuthStore();

  return (
    <PageWrapper title={`Good morning, ${user?.name?.split(' ')[0] ?? 'there'} 👋`}>
      <div className="space-y-6">
        <BenefitsAlert count={7} highValue="PM Awas Yojana" />
        <QuickActions />
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-base font-semibold text-gray-900 mb-3">Upcoming Deadlines</h2>
            <div className="space-y-2">
              {mockDeadlines.map((d) => <DeadlineCard key={d.id} deadline={d} />)}
            </div>
          </div>
          <div>
            <h2 className="text-base font-semibold text-gray-900 mb-3">Recent Activity</h2>
            <div className="bg-white rounded-2xl border border-gray-100 p-4">
              <RecentActivity activities={mockActivities} />
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Dashboard;
