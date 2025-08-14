'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type TalkEntry = {
  issue: string;
  dateTime: string;
  method: 'Phone Call' | 'Letter' | 'In Person';
  person: 'Natalie' | 'Vincent';
};

export default function TalkPage() {
  const router = useRouter();
  const [talks, setTalks] = useState<TalkEntry[]>([]);
  const [issue, setIssue] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [method, setMethod] = useState<'Phone Call' | 'Letter' | 'In Person'>('Phone Call');
  const [person, setPerson] = useState<'Natalie' | 'Vincent'>('Natalie');

  useEffect(() => {
    const saved = localStorage.getItem('scheduledTalks');
    if (saved) setTalks(JSON.parse(saved));
  }, []);

  const handleSave = () => {
    if (!issue.trim() || !dateTime) {
      alert('Please fill in the issue and select date/time.');
      return;
    }

    const newEntry: TalkEntry = { issue: issue.trim(), dateTime, method, person };
    const updated = [...talks, newEntry].sort(
      (a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()
    );

    setTalks(updated);
    localStorage.setItem('scheduledTalks', JSON.stringify(updated));
    setIssue('');
    setDateTime('');
    setMethod('Phone Call');
    setPerson('Natalie');
  };

  return (
    <main className="min-h-screen bg-[#F7F7F7] flex flex-col items-center justify-start p-6 font-sans">
      <div className="max-w-xl w-full bg-white p-8 rounded-xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <Link
            href="/conflict"
            className="text-[#B76E79] underline hover:text-[#A65E69]"
          >
            ← Back to Home
          </Link>
        </div>

        <h1 className="text-3xl font-bold text-[#B76E79] mb-6">🗓️ Schedule a Talk</h1>

        <fieldset className="mb-4">
          <legend className="font-semibold text-[#B76E79] mb-2">Who is scheduling?</legend>
          <label className="inline-flex items-center mr-6">
            <input
              type="radio"
              name="person"
              value="Natalie"
              checked={person === 'Natalie'}
              onChange={() => setPerson('Natalie')}
              className="mr-1"
            />
            Natalie
          </label>
          <label className="inline-flex items-center">
            <input
              type="radio"
              name="person"
              value="Vincent"
              checked={person === 'Vincent'}
              onChange={() => setPerson('Vincent')}
              className="mr-1"
            />
            Vincent
          </label>
        </fieldset>

        <textarea
          rows={3}
          className="w-full p-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#B76E79]"
          placeholder="Describe the issue..."
          value={issue}
          onChange={(e) => setIssue(e.target.value)}
        />

        <label className="block mt-4 mb-1 font-semibold text-[#B76E79]">Choose Date & Time:</label>
        <input
          type="datetime-local"
          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#B76E79]"
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
        />

        <fieldset className="mt-4">
          <legend className="font-semibold text-[#B76E79] mb-2">How will you talk?</legend>
          <label className="inline-flex items-center mr-4">
            <input
              type="radio"
              name="method"
              value="Phone Call"
              checked={method === 'Phone Call'}
              onChange={() => setMethod('Phone Call')}
              className="mr-1"
            />
            Phone Call
          </label>
          <label className="inline-flex items-center mr-4">
            <input
              type="radio"
              name="method"
              value="Letter"
              checked={method === 'Letter'}
              onChange={() => setMethod('Letter')}
              className="mr-1"
            />
            Letter
          </label>
          <label className="inline-flex items-center">
            <input
              type="radio"
              name="method"
              value="In Person"
              checked={method === 'In Person'}
              onChange={() => setMethod('In Person')}
              className="mr-1"
            />
            In Person
          </label>
        </fieldset>

        <button
          onClick={handleSave}
          className="mt-6 bg-[#B76E79] text-white px-6 py-2 rounded-md hover:bg-[#A65E69]"
        >
          Schedule Talk
        </button>

        {talks.length > 0 && (
          <div className="mt-8 max-h-64 overflow-auto space-y-4">
            <h2 className="text-xl font-semibold text-[#B76E79] mb-4">All Scheduled Talks</h2>
            {talks.map((talk, idx) => (
              <div
                key={idx}
                className="p-4 bg-[#FFF0F5] rounded-md text-[#555] whitespace-pre-wrap"
              >
                <div><strong>Person:</strong> {talk.person}</div>
                <div><strong>Issue:</strong> {talk.issue}</div>
                <div><strong>Date & Time:</strong> {new Date(talk.dateTime).toLocaleString()}</div>
                <div><strong>Method:</strong> {talk.method}</div>
              </div>
            ))}
          </div>
        )}

        {/* New button to go to makeup page */}
        <button
          onClick={() => router.push('/conflict/sessions/makeup')}
          className="mt-8 bg-[#B76E79] text-white px-6 py-2 rounded-md hover:bg-[#A65E69]"
        >
          Go to Makeup Page
        </button>
      </div>
    </main>
  );
}
