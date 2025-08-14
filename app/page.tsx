import Link from 'next/link';

const features = [
  { title: 'Mood Tracker', href: '/mood-tracker', emoji: '😊' },
  { title: 'Journal', href: '/journal', emoji: '📓' },
  { title: 'Calendar', href: '/calendar', emoji: '🗓️' },
  { title: 'Chat', href: '/chat', emoji: '💬' },
  { title: 'Gratitude', href: '/gratitude', emoji: '🙏' },
  { title: 'Conflict Resolution', href: '/conflict', emoji: '🤝' },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFD1DC] py-12 px-6 text-black">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-[#8B0000]">
        💖 Romantic Haven
      </h1>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {features.map((feature) => (
          <Link
            key={feature.href}
            href={feature.href}
            className="block p-8 bg-white rounded-xl shadow-lg hover:bg-pink-300 hover:text-black transition"
          >
            <div className="text-4xl mb-4">{feature.emoji}</div>
            <div className="text-xl font-semibold">{feature.title}</div>
          </Link>
        ))}
      </div>
    </main>
  );
}
