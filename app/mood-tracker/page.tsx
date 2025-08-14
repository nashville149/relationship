'use client';

import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
} from 'firebase/firestore';

type MoodEntry = {
  user: 'Nashville' | 'Vincent';
  mood: string;
  note?: string;
  date: string;
};

export default function MoodTracker() {
  const [selectedUser, setSelectedUser] = useState<'Nashville' | 'Vincent' | ''>('');
  const [selectedMood, setSelectedMood] = useState('');
  const [reason, setReason] = useState('');
  const [history, setHistory] = useState<MoodEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<'All' | 'Nashville' | 'Vincent'>('All');

  const users = ['Nashville', 'Vincent'];
  const moodOptions = [
    { mood: 'Happy', emoji: '😄' },
    { mood: 'Tired', emoji: '😴' },
    { mood: 'Stressed', emoji: '😰' },
    { mood: 'Excited', emoji: '🥳' },
    { mood: 'Sad', emoji: '😢' },
    { mood: 'Anxious', emoji: '😟' },
    { mood: 'Calm', emoji: '😌' },
    { mood: 'Angry', emoji: '😠' },
  ];

  const moodCollection = collection(db, 'moods');

  useEffect(() => {
    const fetchMoods = async () => {
      setLoading(true);
      const q = query(moodCollection, orderBy('date', 'desc'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((doc) => doc.data() as MoodEntry);
      setHistory(data);
      setLoading(false);
    };
    fetchMoods();
  }, []);

  const handleSubmit = async () => {
    if (!selectedUser || !selectedMood || !reason.trim()) {
      alert('Please select a user, mood, and provide a reason.');
      return;
    }

    const moodEmoji = moodOptions.find((m) => m.mood === selectedMood)?.emoji || '';

    const newEntry: MoodEntry = {
      user: selectedUser,
      mood: `${moodEmoji} ${selectedMood}`,
      note: reason.trim(),
      date: new Date().toISOString(),
    };

    await addDoc(moodCollection, newEntry);

    setHistory([newEntry, ...history]);
    setSelectedUser('');
    setSelectedMood('');
    setReason('');
  };

  const filteredHistory =
    filter === 'All' ? history : history.filter((entry) => entry.user === filter);

  const getUserStyles = (user: string) => {
    if (user === 'Nashville') {
      return 'bg-pink-100 border-pink-400 text-pink-800';
    } else if (user === 'Vincent') {
      return 'bg-black text-white border-gray-700';
    }
    return '';
  };

  return (
    <main className="max-w-xl mx-auto p-6 space-y-6 font-sans">
      <h1 className="text-3xl font-bold mb-4 text-center">🧠 Mood Tracker</h1>

      {/* Mood Input */}
      <section className="space-y-4">
        <div>
          <label className="block font-semibold mb-1">Who is logging this mood?</label>
          <div className="flex gap-4">
            {users.map((user) => (
              <button
                key={user}
                onClick={() => setSelectedUser(user as 'Nashville' | 'Vincent')}
                className={`px-4 py-2 rounded border ${
                  selectedUser === user
                    ? getUserStyles(user)
                    : 'border-gray-300 hover:bg-gray-100'
                }`}
              >
                {user}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block font-semibold mb-1">Select Mood</label>
          <div className="flex flex-wrap gap-3">
            {moodOptions.map(({ mood, emoji }) => (
              <button
                key={mood}
                onClick={() => setSelectedMood(mood)}
                className={`px-4 py-2 rounded border flex items-center gap-2 ${
                  selectedMood === mood
                    ? 'bg-purple-300 border-purple-500 text-purple-900'
                    : 'border-gray-300 hover:bg-gray-100'
                }`}
              >
                <span>{emoji}</span>
                <span>{mood}</span>
              </button>
            ))}
          </div>
        </div>

        <textarea
          placeholder="Why do you feel this way?"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          required
          rows={3}
          className="w-full border border-pink-300 rounded-md p-2 resize-none focus:ring focus:ring-pink-200"
        />

        <button
          onClick={handleSubmit}
          className="bg-pink-600 text-white px-5 py-2 rounded-md hover:bg-pink-700 transition"
        >
          Save Mood
        </button>
      </section>

      {/* Mood History */}
      <section>
        <h2 className="text-xl font-semibold mb-2">📅 Mood History</h2>

        {/* Filter Buttons */}
        <div className="flex gap-4 mb-4">
          {['All', 'Nashville', 'Vincent'].map((val) => (
            <button
              key={val}
              onClick={() => setFilter(val as 'All' | 'Nashville' | 'Vincent')}
              className={`px-3 py-1 rounded border ${
                filter === val
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'border-gray-300 hover:bg-gray-100'
              }`}
            >
              {val}
            </button>
          ))}
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : filteredHistory.length === 0 ? (
          <p className="text-gray-500">No entries yet.</p>
        ) : (
          <ul className="space-y-4">
            {filteredHistory.map((entry, idx) => (
              <li
                key={idx}
                className={`p-4 border rounded shadow-sm ${getUserStyles(entry.user)}`}
              >
                <div className="font-semibold">
                  {entry.user} felt <span className="italic">{entry.mood}</span>
                </div>
                {entry.note && <div className="mt-1">{entry.note}</div>}
                <div className="text-sm text-gray-300 mt-1">
                  {new Date(entry.date).toLocaleString()}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

