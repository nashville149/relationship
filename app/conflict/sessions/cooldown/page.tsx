'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const cooldownIdeas = [
  'Take a short walk',
  'Listen to calming music',
  'Practice deep breathing',
  'Drink a glass of water',
  'Do light stretching',
];

type CooldownEntry = {
  user: string;
  idea: string;
  duration: number;
};

export default function CooldownPage() {
  const router = useRouter();

  const [selectedUser, setSelectedUser] = useState('');
  const [selectedIdea, setSelectedIdea] = useState('');
  const [duration, setDuration] = useState(5);
  const [cooldownHistory, setCooldownHistory] = useState<CooldownEntry[]>([]);

  const [countdown, setCountdown] = useState(0);
  const [isCountdownRunning, setIsCountdownRunning] = useState(false);
  const [showReminderButton, setShowReminderButton] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const countdownTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleSave = () => {
    if (!selectedUser || !selectedIdea || duration <= 0) {
      setStatusMessage('Please fill out all fields correctly.');
      return;
    }

    const newEntry: CooldownEntry = {
      user: selectedUser,
      idea: selectedIdea,
      duration,
    };

    setCooldownHistory((prev) => [...prev, newEntry]);
    setStatusMessage('Cooldown saved. Starting in 10 seconds...');
    setTimeout(() => {
      setCountdown(duration * 60);
      setIsCountdownRunning(true);
      setShowReminderButton(true);
    }, 10 * 1000);
  };

  useEffect(() => {
    if (isCountdownRunning) {
      countdownTimerRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(countdownTimerRef.current!);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
    };
  }, [isCountdownRunning]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <main className="min-h-screen bg-[#E6E6FA] text-[#333] flex flex-col items-center justify-center p-6 font-sans">
      <div className="bg-white p-8 rounded-xl shadow-2xl max-w-4xl w-full text-center">
        <Link
          href="/conflict"
          className="inline-block text-lg font-semibold text-[#B76E79] underline hover:text-[#A65E69] mb-4"
        >
          ← Back to Main Menu
        </Link>

        <h1 className="text-3xl font-extrabold text-[#B76E79] mb-2">🐾 Quick Cool-Down</h1>
        <p className="text-md mb-6 text-[#444]">A moment of calm can change everything.</p>

        <div className="flex flex-col md:flex-row gap-6">
          {/* History / Left Panel */}
          <div className="flex-1 bg-[#FADADD] p-6 rounded-xl text-left shadow-inner">
            <h3 className="text-xl font-semibold text-[#B76E79] mb-4">Cooldown History</h3>

            {cooldownHistory.length === 0 ? (
              <p className="text-gray-500">No cooldowns saved yet.</p>
            ) : (
              <div className="space-y-3">
                {cooldownHistory.map((entry, index) => (
                  <div key={index} className="bg-white p-3 rounded shadow text-sm">
                    <p><strong>User:</strong> {entry.user}</p>
                    <p><strong>Idea:</strong> {entry.idea}</p>
                    <p><strong>Duration:</strong> {entry.duration} min</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Form / Right Panel */}
          <div className="flex-1 bg-[#FADADD] p-6 rounded-xl shadow-inner flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <label className="block font-medium text-gray-700 mb-1">Select User:</label>
                <div className="flex gap-4">
                  {['Nashville', 'Vincent'].map((user) => (
                    <label key={user} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="user"
                        value={user}
                        checked={selectedUser === user}
                        onChange={(e) => setSelectedUser(e.target.value)}
                        className="form-radio text-[#B76E79]"
                      />
                      {user}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-medium text-gray-700 mb-1">Cooldown Idea:</label>
                <div className="space-y-1">
                  {cooldownIdeas.map((idea, index) => (
                    <label key={index} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="idea"
                        value={idea}
                        checked={selectedIdea === idea}
                        onChange={(e) => setSelectedIdea(e.target.value)}
                        className="form-radio text-[#B76E79]"
                      />
                      {idea}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-medium text-gray-700 mb-1">Duration (minutes):</label>
                <input
                  type="number"
                  min={1}
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-24 p-2 border border-gray-300 rounded"
                />
              </div>

              <button
                onClick={handleSave}
                className="w-full bg-[#C1A64D] text-white font-bold py-2 px-4 rounded hover:bg-[#A88C3E]"
              >
                Save and Start Cooldown
              </button>
            </div>

            {/* Countdown Timer */}
            {isCountdownRunning && (
              <div className="mt-6 text-center">
                <p className="text-4xl font-mono text-[#B76E79]">{formatTime(countdown)}</p>
                <p className="text-sm text-gray-600 mt-1">Cooldown in progress...</p>
              </div>
            )}

            {/* Reminder Button */}
            {showReminderButton && (
              <button
                onClick={() => router.push('/conflict/sessions/reminders')}
                className="mt-6 w-full bg-[#B76E79] text-white py-2 px-4 rounded hover:bg-[#9b5a64]"
              >
                Continue to Reminder →
              </button>
            )}
          </div>
        </div>

        {/* Status Message */}
        {statusMessage && (
          <div className="mt-6 p-4 bg-yellow-100 text-yellow-800 rounded">
            {statusMessage}
          </div>
        )}
      </div>
    </main>
  );
}
