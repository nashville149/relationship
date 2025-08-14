import Link from 'next/link';

export default function ConflictHub() {
  const steps = [
    { href: '/conflict/sessions/intro', label: '🧭 Introduction' },
    { href: '/conflict/sessions/talk', label: '🗣️ Talk It Out' },
    { href: '/conflict/sessions/cooldown', label: '🧊 Cool Down' }, 
    { href: '/conflict/sessions/reminders', label: '🔔 Agreements & Reminders' },
    { href: '/conflict/sessions/makeup', label: '💞 Make Up' },
  ];

  return (
    <div className="min-h-screen bg-black text-pink-300 max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">💬 Conflict Resolution Hub</h1>
      <p className="mb-6 text-pink-400">
        This is a safe space to process conflicts with love, patience, and honesty. 
        Move through the steps at your own pace.
      </p>

      <ul className="space-y-3 mb-8">
        {steps.map((step, idx) => (
          <li key={idx}>
            <Link
              href={step.href}
              className="block bg-pink-900 hover:bg-pink-800 px-4 py-3 rounded transition"
            >
              {step.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Home Button */}
      <Link
        href="/"
        className="inline-block bg-pink-700 hover:bg-pink-600 text-white px-6 py-3 rounded font-semibold transition"
      >
        🏠 Home
      </Link>
    </div>
  );
}
