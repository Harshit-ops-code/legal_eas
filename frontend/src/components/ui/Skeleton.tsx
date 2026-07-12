import React from 'react';

interface SkeletonProps {
  width?: string;
  height?: string;
  className?: string;
  rounded?: string;
  lines?: number;
}

const Skeleton: React.FC<SkeletonProps> = ({
  width = 'w-full',
  height = 'h-4',
  className = '',
  rounded = 'rounded-md',
  lines = 1,
}) => {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`animate-pulse bg-gray-200 ${width} ${height} ${rounded} ${className}`}
        />
      ))}
    </div>
  );
};

export const SkeletonCard: React.FC = () => (
  <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-4">
    <div className="flex items-center gap-3">
      <div className="animate-pulse bg-gray-200 w-10 h-10 rounded-full" />
      <div className="space-y-2 flex-1">
        <Skeleton width="w-1/3" />
        <Skeleton width="w-1/5" height="h-3" />
      </div>
    </div>
    <Skeleton lines={3} />
  </div>
);

export default Skeleton;
