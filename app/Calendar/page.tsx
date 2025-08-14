'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { FaCalendarAlt, FaSpinner } from 'react-icons/fa';

export default function CalendarPage() {
  const [reflections, setReflections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  useEffect(() => {
    fetchReflections();
  }, []);

  async function fetchReflections() {
    setLoading(true);
    try {
      // The corrected URL now correctly points to the new API route.
      const res = await fetch('/api/calendar');
      const data = await res.json();
      if (data.success) {
        setReflections(data.reflections);
      }
    } catch (error) {
      console.error('Failed to load reflections', error);
    } finally {
      setLoading(false);
    }
  }

  // Helper function to get dates with reflections for the calendar.
  const datesWithReflections = reflections.map(r => new Date(r.createdAt).toDateString());

  const filteredReflections = selectedDate
    ? reflections.filter(r => new Date(r.createdAt).toDateString() === selectedDate.toDateString())
    : [];

  // Function to apply a class to calendar tiles with reflections.
  function tileClassName({ date, view }: { date: Date, view: string }) {
    if (view === 'month' && datesWithReflections.includes(date.toDateString())) {
      return 'bg-[#C1A64D] text-white rounded-full';
    }
    return '';
  }

  return (
    <main className="min-h-screen bg-[#E6E6FA] text-[#333333] flex flex-col items-center justify-start p-6 font-sans">
      <div className="bg-white p-8 rounded-xl shadow-2xl max-w-4xl w-full text-center">
        <Link 
          href="/conflict" 
          className="inline-block text-lg font-semibold text-[#B76E79] underline hover:text-[#A65E69] mb-4"
        >
          ← Back to Main Menu
        </Link>
        <h1 className="text-3xl font-extrabold text-[#B76E79] mb-6 flex items-center justify-center gap-2">
          <FaCalendarAlt className="text-[#C1A64D]" />
          Conflict Reflection Calendar
        </h1>

        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="w-full md:w-1/2">
            <Calendar
              onChange={(value) => setSelectedDate(value as Date)}
              value={selectedDate}
              tileClassName={tileClassName}
              className="react-calendar-custom"
            />
          </div>

          <section className="w-full md:w-1/2 mt-6 md:mt-0">
            <h2 className="text-xl font-semibold mb-4">
              {selectedDate ? `Reflections on ${selectedDate.toDateString()}` : "Select a date"}
            </h2>

            {loading ? (
              <div className="flex justify-center items-center h-24">
                <FaSpinner className="animate-spin text-4xl text-gray-400" />
              </div>
            ) : filteredReflections.length === 0 ? (
              <p className="text-gray-500">No reflections on this date.</p>
            ) : (
              <ul className="space-y-4 max-h-96 overflow-y-auto">
                {filteredReflections.map((r: any) => (
                  <li key={r.id} className="bg-[#FFF0F5] p-4 rounded-lg shadow-md">
                    <p className="font-bold text-[#B76E79] mb-1">Conflict with {r.user}</p>
                    <p className="text-gray-700"><strong>Summary:</strong> {r.conflict}</p>
                    <p className="text-gray-700"><strong>My Thoughts:</strong> {r.thoughts}</p>
                    <p className="text-gray-700">
                      <strong>Resolution:</strong> {r.resolution || <em>Not provided yet</em>}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
