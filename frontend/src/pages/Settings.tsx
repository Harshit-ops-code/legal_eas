import React from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import { useAuthStore } from '../store/authStore';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Settings: React.FC = () => {
  const { user } = useAuthStore();

  return (
    <PageWrapper title="Settings ⚙️">
      <div className="max-w-lg mx-auto space-y-6">
        {/* Profile */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
          <h2 className="text-base font-semibold text-gray-900">Profile</h2>
          <Input label="Full Name" defaultValue={user?.name ?? ''} id="settings-name" />
          <Input label="Email" type="email" defaultValue={user?.email ?? ''} id="settings-email" />
          <Button size="sm">Save Changes</Button>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
          <h2 className="text-base font-semibold text-gray-900">Notifications</h2>
          {[
            'Deadline reminders',
            'New benefit alerts',
            'Document expiry warnings',
          ].map((item) => (
            <label key={item} className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-700">{item}</span>
              <input type="checkbox" defaultChecked className="accent-indigo-600 w-4 h-4" />
            </label>
          ))}
        </div>

        {/* Danger Zone */}
        <div className="bg-red-50 border border-red-100 rounded-2xl p-6 space-y-3">
          <h2 className="text-base font-semibold text-red-700">Danger Zone</h2>
          <Button variant="danger" size="sm">Delete Account</Button>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Settings;
