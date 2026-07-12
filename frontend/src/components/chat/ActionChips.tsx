import React from 'react';

const QUICK_CHIPS = [
  'What are my tenant rights?',
  'How to file an RTI?',
  'Explain consumer protection',
  'Cyber crime complaint steps',
  'Workers rights in India',
];

interface ActionChipsProps {
  onChipClick: (text: string) => void;
}

const ActionChips: React.FC<ActionChipsProps> = ({ onChipClick }) => {
  return (
    <div className="px-4 py-2 bg-gray-50 border-t border-gray-100">
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip}
            onClick={() => onChipClick(chip)}
            className="flex-shrink-0 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs text-gray-600 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ActionChips;
