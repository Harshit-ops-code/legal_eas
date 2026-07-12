/**
 * Maps a health score (0-100) to a color string.
 */
export const scoreColor = (score: number): string => {
  if (score >= 75) return '#22c55e'; // green
  if (score >= 50) return '#f59e0b'; // amber
  return '#ef4444'; // red
};

export const scoreLabel = (score: number): string => {
  if (score >= 75) return 'Good';
  if (score >= 50) return 'Fair';
  return 'Poor';
};

export const scoreBgClass = (score: number): string => {
  if (score >= 75) return 'bg-green-100 text-green-800';
  if (score >= 50) return 'bg-amber-100 text-amber-800';
  return 'bg-red-100 text-red-800';
};
