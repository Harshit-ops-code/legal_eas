import React, { useState } from 'react';

const TIMES = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];

interface BookingCalendarProps {
  lawyerId: string;
  onBook: (date: string, time: string) => void;
  bookedSlots?: string[];
}

const BookingCalendar: React.FC<BookingCalendarProps> = ({
  lawyerId: _lawyerId,
  onBook,
  bookedSlots = [],
}) => {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');

  const today = new Date().toISOString().split('T')[0];

  const handleBook = () => {
    if (selectedDate && selectedTime) {
      onBook(selectedDate, selectedTime);
    }
  };

  return (
    <div className="space-y-5">
      {/* Date Picker */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Date
        </label>
        <input
          type="date"
          min={today}
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          aria-label="Booking date"
        />
      </div>

      {/* Time Slots */}
      {selectedDate && (
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Select Time</p>
          <div className="grid grid-cols-4 gap-2">
            {TIMES.map((time) => {
              const slotKey = `${selectedDate}T${time}`;
              const isBooked = bookedSlots.includes(slotKey);
              return (
                <button
                  key={time}
                  onClick={() => !isBooked && setSelectedTime(time)}
                  disabled={isBooked}
                  className={`py-2 rounded-xl text-xs font-medium border transition-all ${
                    selectedTime === time
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : isBooked
                      ? 'bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-indigo-300'
                  }`}
                >
                  {time}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        onClick={handleBook}
        disabled={!selectedDate || !selectedTime}
        className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Confirm Booking
      </button>
    </div>
  );
};

export default BookingCalendar;
