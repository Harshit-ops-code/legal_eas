import React from 'react';

const SPECIALIZATIONS = [
  'All',
  'Criminal',
  'Property',
  'Family',
  'Consumer',
  'Cyber',
  'Labour',
  'Corporate',
];

interface LawyerFilterProps {
  selected: string;
  onChange: (value: string) => void;
  minRating: number;
  onRatingChange: (value: number) => void;
}

const LawyerFilter: React.FC<LawyerFilterProps> = ({
  selected,
  onChange,
  minRating,
  onRatingChange,
}) => {
  return (
    <div className="space-y-4">
      {/* Specialization chips */}
      <div>
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
          Specialization
        </p>
        <div className="flex gap-2 flex-wrap">
          {SPECIALIZATIONS.map((spec) => (
            <button
              key={spec}
              onClick={() => onChange(spec)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                selected === spec
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>

      {/* Rating filter */}
      <div>
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
          Min Rating: {minRating}+
        </p>
        <input
          type="range"
          min={1}
          max={5}
          step={0.5}
          value={minRating}
          onChange={(e) => onRatingChange(parseFloat(e.target.value))}
          className="w-full accent-indigo-600"
        />
      </div>
    </div>
  );
};

export default LawyerFilter;
