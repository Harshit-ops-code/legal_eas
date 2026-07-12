import React from 'react';
import { formatDate } from '../../utils/formatDate';

interface Activity {
  id: string;
  action: string;
  detail: string;
  timestamp: string;
  icon: string;
}

interface RecentActivityProps {
  activities: Activity[];
}

const RecentActivity: React.FC<RecentActivityProps> = ({ activities }) => {
  if (activities.length === 0) {
    return (
      <div className="py-8 text-center text-gray-400 text-sm">
        No recent activity
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {activities.map((activity) => (
        <div key={activity.id} className="flex items-start gap-3">
          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-sm">{activity.icon}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900">{activity.action}</p>
            <p className="text-xs text-gray-500 truncate">{activity.detail}</p>
          </div>
          <span className="text-xs text-gray-400 flex-shrink-0">
            {formatDate(activity.timestamp)}
          </span>
        </div>
      ))}
    </div>
  );
};

export default RecentActivity;
