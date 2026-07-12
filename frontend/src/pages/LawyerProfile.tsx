import React from 'react';
import { useParams } from 'react-router-dom';
import PageWrapper from '../components/layout/PageWrapper';
import BookingCalendar from '../components/lawyers/BookingCalendar';
import Badge from '../components/ui/Badge';

const LawyerProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const handleBook = (date: string, time: string) => {
    alert(`Booking confirmed for ${date} at ${time}`);
  };

  return (
    <PageWrapper>
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Profile */}
          <div className="md:col-span-2 bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
            <div className="flex items-start gap-5">
              <div className="w-20 h-20 bg-indigo-100 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0">
                👨‍⚖️
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Adv. Priya Mehta</h1>
                <p className="text-gray-500 text-sm">Consumer & Civil Law Specialist</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-yellow-400">★ 4.8</span>
                  <span className="text-gray-400 text-sm">(124 reviews)</span>
                  <Badge variant="success" size="sm">Verified</Badge>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">About</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                15+ years experience in consumer protection, civil disputes, and RTI applications. 
                Has represented clients before District Consumer Forums, State Commissions, and High Courts.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Practice Areas</h3>
              <div className="flex flex-wrap gap-2">
                {['Consumer Rights', 'Civil Disputes', 'RTI', 'Property Disputes'].map((a) => (
                  <Badge key={a} variant="info">{a}</Badge>
                ))}
              </div>
            </div>
          </div>
          {/* Booking */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="mb-4">
              <p className="text-xs text-gray-400">Consultation Fee</p>
              <p className="text-2xl font-bold text-gray-900">₹499</p>
              <p className="text-xs text-gray-400">30-minute video call</p>
            </div>
            <BookingCalendar lawyerId={id ?? '1'} onBook={handleBook} />
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default LawyerProfile;
