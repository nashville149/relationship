'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const reminders = [
  "Relationships have hard moments—this one will pass.",
  "Take a deep breath, and listen with love.",
  "You love your partner—let that guide your response.",
  "Be gentle, even when it's difficult.",
  "Remember: you're a team, not opponents.",
  "Connection matters more than being right.",
  "This too shall pass. Stay present.",
  "Kindness builds bridges. Try one word at a time.",
  "Pause. What would love say right now?",
  "You're both learning. Give grace.",
  "Even storms end. This is just weather.",
  "Speak calmly, even if your heart is loud.",
  "Love grows in patience and understanding.",
  "Disagreements don’t define your love.",
  "You’ve made it through tough times before—you will again.",
  "Assume good intent. Misunderstanding is not malice.",
  "The goal is connection, not victory.",
  "Choose curiosity over judgment.",
  "You’re safe. You’re loved. You’re enough.",
  "Lean in with empathy, not ego."
];

export default function RemindersPage() {
  const [currentReminder, setCurrentReminder] = useState<string | null>(null);
  const [isVincent, setIsVincent] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser')?.toLowerCase() || '';
    const lastCooldownUser = localStorage.getItem('lastCooldownUser')?.toLowerCase() || '';

    setIsVincent(currentUser === 'vincent' || lastCooldownUser === 'vincent');

    const stored = localStorage.getItem('seenReminders');
    const parsed: number[] = stored ? JSON.parse(stored) : [];

    const unseenIndexes = reminders
      .map((_, index) => index)
      .filter((i) => !parsed.includes(i));

    const availableIndexes = unseenIndexes.length > 0 ? unseenIndexes : reminders.map((_, i) => i);

    const randomIndex = availableIndexes[Math.floor(Math.random() * availableIndexes.length)];
    setCurrentReminder(reminders[randomIndex]);

    const updatedSeen = unseenIndexes.length > 0 ? [...parsed, randomIndex] : [randomIndex];
    localStorage.setItem('seenReminders', JSON.stringify(updatedSeen));

    const timer = setTimeout(() => {
  router.push('/conflict/sessions/talk');
}, 30000);


    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="min-h-screen bg-gray-300 text-[#333] flex flex-col items-center justify-center p-6 font-sans">
      <div className="bg-white p-8 rounded-xl shadow-2xl max-w-xl w-full text-center">
        <Link
          href="/conflict"
          className="inline-block text-lg font-semibold text-[#B76E79] underline hover:text-[#A65E69] mb-4"
        >
          ← Back to Main Menu
        </Link>

        <h1 className="text-3xl font-extrabold text-[#B76E79] mb-4">💌 A Gentle Reminder</h1>

        {currentReminder ? (
          <p
            className={`text-xl leading-relaxed font-medium px-4 ${
              isVincent ? 'text-gray-500' : 'text-[#555]'
            }`}
          >
            “{currentReminder}”
          </p>
        ) : (
          <p className="text-lg text-gray-400">Loading your message...</p>
        )}
      </div>
    </main>
  );
}
