'use client';

import { useState, useEffect } from 'react';

type Reflection = {
  id: number;
  user: string;
  sessionId: string;
  conflict: string;
  thoughts: string;
  resolution?: string;
  createdAt: string;
};

const SESSION_ID = 'shared-session-001';

export default function IntroPage() {
  const [selectedUser, setSelectedUser] = useState<'natalie' | 'vincent' | null>(null);
  const [conflictText, setConflictText] = useState('');
  const [solutionText, setSolutionText] = useState('');
  const [reflections, setReflections] = useState<Reflection[]>([]);
  const [loading, setLoading] = useState(false);
  const [savingConflict, setSavingConflict] = useState(false);
  const [savingSolution, setSavingSolution] = useState(false);

  useEffect(() => {
    fetchReflections();
  }, []);

  async function fetchReflections() {
    setLoading(true);
    try {
      const res = await fetch(`/api/conflict/intro-reflection?sessionId=${SESSION_ID}`);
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

  async function saveConflict() {
    if (!selectedUser || !conflictText.trim()) {
      alert('Select your name and enter the conflict.');
      return;
    }

    setSavingConflict(true);

    try {
      const res = await fetch('/api/conflict/intro-reflection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user: selectedUser,
          sessionId: SESSION_ID,
          conflict: conflictText,
          thoughts: conflictText,
          resolution: '',
        }),
      });
      const data = await res.json();

      if (data.success) {
        setConflictText('');
        await fetchReflections();
      } else {
        alert(data.error || 'Failed to save conflict.');
      }
    } catch (error) {
      console.error(error);
      alert('Error saving conflict.');
    } finally {
      setSavingConflict(false);
    }
  }

  async function saveSolution(user: 'natalie' | 'vincent') {
    if (!solutionText.trim()) {
      alert('Please write a possible solution.');
      return;
    }

    setSavingSolution(true);

    try {
      const existing = reflections.find((r) => r.user === user);

      if (!existing) {
        alert(`No reflection found for ${user}, please save your conflict first.`);
        setSavingSolution(false);
        return;
      }

      const res = await fetch('/api/conflict/intro-reflection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user,
          sessionId: SESSION_ID,
          conflict: existing.conflict,
          thoughts: existing.thoughts,
          resolution: solutionText,
        }),
      });
      const data = await res.json();

      if (data.success) {
        setSolutionText('');
        await fetchReflections();
      } else {
        alert(data.error || 'Failed to save solution.');
      }
    } catch (error) {
      console.error(error);
      alert('Error saving solution.');
    } finally {
      setSavingSolution(false);
    }
  }

  // Check if both users have saved conflict and solution
  const canProceedToCooldown = ['natalie', 'vincent'].every((user) => {
    const reflection = reflections.find((r) => r.user === user);
    return reflection && reflection.conflict.trim() && reflection.resolution && reflection.resolution.trim();
  });

  function proceedToCooldown() {
    window.location.href = '/conflict/sessions/cooldown';
  }

  return (
    <div className="flex max-w-6xl mx-auto mt-12 gap-10 px-4">
      {/* Left: Conflict history */}
      <div className="flex-1 bg-white p-6 rounded shadow h-[600px] overflow-y-auto">
        <h2 className="text-2xl font-semibold mb-4">Conflict History</h2>

        {loading ? (
          <p>Loading...</p>
        ) : reflections.length === 0 ? (
          <p>No conflicts saved yet.</p>
        ) : (
          reflections.map((r) => (
            <div key={r.id} className="mb-6 border border-gray-200 p-4 rounded">
              <h3 className="font-bold mb-1 capitalize">{r.user}</h3>
              <p><strong>Conflict:</strong> {r.conflict}</p>
              <p><strong>Thoughts:</strong> {r.thoughts}</p>
              <p><strong>Possible Solution:</strong> {r.resolution || <em>None yet</em>}</p>
              <small className="text-gray-500">Saved on {new Date(r.createdAt).toLocaleString()}</small>
            </div>
          ))
        )}
      </div>

      {/* Right: Form inputs */}
      <div className="w-96 bg-white p-6 rounded shadow space-y-6">
        <h2 className="text-2xl font-semibold mb-4">Add Conflict & Solution</h2>

        {/* User selection */}
        <div className="flex gap-4 mb-4">
          {['natalie', 'vincent'].map((user) => (
            <button
              key={user}
              onClick={() => setSelectedUser(user as 'natalie' | 'vincent')}
              className={`flex-1 py-2 rounded font-semibold ${
                selectedUser === user
                  ? user === 'natalie'
                    ? 'bg-purple-600 text-white'
                    : 'bg-black text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              I’m {user.charAt(0).toUpperCase() + user.slice(1)}
            </button>
          ))}
        </div>

        {/* Conflict input */}
        <textarea
          rows={4}
          placeholder="Describe the conflict..."
          className="w-full p-3 border border-gray-300 rounded"
          value={conflictText}
          onChange={(e) => setConflictText(e.target.value)}
          disabled={!selectedUser}
        />

        <button
          onClick={saveConflict}
          disabled={!selectedUser || !conflictText.trim() || savingConflict}
          className={`w-full py-2 rounded text-white font-semibold ${
            savingConflict ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {savingConflict ? 'Saving conflict...' : 'Save Conflict'}
        </button>

        <hr />

        {/* Solution input */}
        <textarea
          rows={3}
          placeholder="Write a possible solution..."
          className="w-full p-3 border border-gray-300 rounded"
          value={solutionText}
          onChange={(e) => setSolutionText(e.target.value)}
          disabled={!selectedUser}
        />

        {/* Buttons for each user to save solution */}
        <div className="flex gap-4">
          {['natalie', 'vincent'].map((user) => (
            <button
              key={user}
              onClick={() => saveSolution(user as 'natalie' | 'vincent')}
              disabled={savingSolution || selectedUser !== user}
              className={`flex-1 py-2 rounded text-white font-semibold ${
                savingSolution ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              {savingSolution ? 'Saving...' : `Save Solution as ${user.charAt(0).toUpperCase() + user.slice(1)}`}
            </button>
          ))}
        </div>

        {/* Proceed button */}
        {canProceedToCooldown && (
          <button
            onClick={proceedToCooldown}
            className="mt-6 w-full py-3 bg-indigo-600 text-white font-bold rounded hover:bg-indigo-700"
          >
            Proceed to Cooldown
          </button>
        )}
      </div>
    </div>
  );
}
