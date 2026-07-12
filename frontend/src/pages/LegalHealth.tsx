import React from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import HealthScoreRing from '../components/dashboard/HealthScoreRing';
import Badge from '../components/ui/Badge';

const tasks = [
  { label: 'Add a rental or employment contract', done: true },
  { label: 'Check your government benefit eligibility', done: true },
  { label: 'Store identity documents in Vault', done: false },
  { label: 'Complete your legal profile', done: false },
  { label: 'Consult a lawyer for key concerns', done: false },
];

const LegalHealth: React.FC = () => {
  const score = 64;

  return (
    <PageWrapper title="Legal Health Score ❤️">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Score Card */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-8">
          <div className="relative">
            <HealthScoreRing score={score} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <span className="text-3xl font-bold text-gray-900">{score}</span>
                <p className="text-xs text-gray-400">/ 100</p>
              </div>
            </div>
          </div>
          <div>
            <Badge variant="warning" className="mb-2">Needs Improvement</Badge>
            <h2 className="text-lg font-bold text-gray-900">Your Legal Health</h2>
            <p className="text-sm text-gray-500 mt-1">Complete the tasks below to improve your score.</p>
          </div>
        </div>

        {/* Improvement Tasks */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Improvement Checklist</h3>
          <div className="space-y-3">
            {tasks.map((task, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                  task.done ? 'bg-green-500' : 'bg-gray-200'
                }`}>
                  {task.done && <span className="text-white text-xs">✓</span>}
                </div>
                <span className={task.done ? 'line-through text-gray-400' : 'text-gray-700'}>
                  {task.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default LegalHealth;
