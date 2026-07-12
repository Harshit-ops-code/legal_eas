import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import { ROUTES } from '../constants/routes';

const steps = [
  {
    title: 'Where are you located?',
    field: 'state',
    options: ['Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'West Bengal', 'Gujarat', 'Other'],
  },
  {
    title: 'What is your occupation?',
    field: 'occupation',
    options: ['Student', 'Salaried Employee', 'Self-Employed', 'Business Owner', 'Farmer', 'Retired', 'Other'],
  },
  {
    title: 'What legal areas concern you most?',
    field: 'interests',
    multi: true,
    options: ['Consumer Rights', 'Property & Rent', 'Criminal Law', 'Family Law', 'Cyber Crime', 'Labour Rights', 'Government Benefits'],
  },
];

const Onboarding: React.FC = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const navigate = useNavigate();

  const current = steps[step];

  const handleSelect = (value: string) => {
    if (current.multi) {
      const existing = (answers[current.field] as string[]) ?? [];
      const updated = existing.includes(value)
        ? existing.filter((v) => v !== value)
        : [...existing, value];
      setAnswers({ ...answers, [current.field]: updated });
    } else {
      setAnswers({ ...answers, [current.field]: value });
    }
  };

  const isSelected = (value: string) => {
    const val = answers[current.field];
    return Array.isArray(val) ? val.includes(value) : val === value;
  };

  const handleNext = () => {
    if (step < steps.length - 1) setStep(step + 1);
    else navigate(ROUTES.DASHBOARD);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl p-8">
        {/* Progress */}
        <div className="flex gap-1.5 mb-8">
          {steps.map((_, i) => (
            <div key={i} className={`flex-1 h-1.5 rounded-full transition-colors ${i <= step ? 'bg-indigo-600' : 'bg-gray-100'}`} />
          ))}
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-6">{current.title}</h2>

        <div className="grid grid-cols-2 gap-3 mb-8">
          {current.options.map((option) => (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              className={`py-3 px-4 rounded-xl border text-sm font-medium text-left transition-all ${
                isSelected(option)
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 text-gray-700 hover:border-indigo-200'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <Button
          onClick={handleNext}
          className="w-full"
          size="lg"
          disabled={!answers[current.field] || (Array.isArray(answers[current.field]) && (answers[current.field] as string[]).length === 0)}
        >
          {step < steps.length - 1 ? 'Continue →' : 'Enter Juris 🎉'}
        </Button>
      </div>
    </div>
  );
};

export default Onboarding;
