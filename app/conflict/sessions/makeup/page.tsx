'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const makeupIdeas = [
  'Plan a surprise dinner.',
  'Write a handwritten letter.',
  'Go on a walk together.',
  'Watch your favorite movie together.',
  'Cook their favorite meal.',
  'Plan a no-phone time to talk.',
  'Recreate your first date.',
  'Give them a heartfelt compliment.',
];

// Simple modal component for popup
function Modal({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white p-6 rounded shadow-lg max-w-md w-full">
        {children}
        <button
          onClick={onClose}
          className="mt-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default function MakeupPage() {
  const [currentUser, setCurrentUser] = useState<'vincent' | 'natalie'>('vincent');
  const [selectedIdea, setSelectedIdea] = useState<string | null>(null);
  const [proposer, setProposer] = useState<'vincent' | 'natalie' | null>(null);
  const [agreed, setAgreed] = useState<boolean | null>(null);
  const [reason, setReason] = useState('');
  const [finalIdea, setFinalIdea] = useState<string | null>(null);

  const [showDisagreeModal, setShowDisagreeModal] = useState(false);
  const [tempReason, setTempReason] = useState('');
  const [tempNewIdea, setTempNewIdea] = useState<string | null>(null);

  // Load saved data from localStorage on mount
  useEffect(() => {
    const data = localStorage.getItem('makeupData');
    if (data) {
      const parsed = JSON.parse(data);
      setSelectedIdea(parsed.selectedIdea);
      setProposer(parsed.proposer || null);
      setAgreed(parsed.agreed);
      setReason(parsed.reason || '');
      setFinalIdea(parsed.finalIdea || null);
    }
  }, []);

  const saveData = (data: any) => {
    localStorage.setItem('makeupData', JSON.stringify(data));
  };

  // Vincent or Natalie proposes idea only if no idea proposed yet
  const handleChooseIdea = (idea: string) => {
    if (selectedIdea) return; // no new proposal if already set
    const data = {
      selectedIdea: idea,
      proposer: currentUser,
      agreed: null,
      reason: '',
      finalIdea: null,
    };
    setSelectedIdea(idea);
    setProposer(currentUser);
    setAgreed(null);
    setReason('');
    setFinalIdea(null);
    saveData(data);
  };

  // Agree button pressed by non-proposer
  const handleAgree = () => {
    setAgreed(true);
    const data = {
      selectedIdea,
      proposer,
      agreed: true,
      reason: '',
      finalIdea: null,
    };
    saveData(data);
  };

  // Disagree button pressed by non-proposer, open modal
  const handleDisagree = () => {
    setShowDisagreeModal(true);
  };

  // Submit reason + new idea from modal
  const handleSubmitDisagree = () => {
    if (!tempReason.trim() || !tempNewIdea) return alert('Please provide reason and select a new idea.');
    setAgreed(false);
    setReason(tempReason.trim());
    setFinalIdea(tempNewIdea);
    setShowDisagreeModal(false);
    // Save
    const data = {
      selectedIdea,
      proposer,
      agreed: false,
      reason: tempReason.trim(),
      finalIdea: tempNewIdea,
    };
    saveData(data);
    // Clear modal temp states
    setTempReason('');
    setTempNewIdea(null);
  };

  // Done button resets UI cycle but keeps data in localStorage
  const handleDone = () => {
    setSelectedIdea(null);
    setProposer(null);
    setAgreed(null);
    setReason('');
    setFinalIdea(null);
  };

  // Determine if current user can propose idea
  const canProposeIdea = !selectedIdea;

  // Determine if current user is the proposer
  const isProposer = proposer === currentUser;

  return (
    <main className="min-h-screen bg-[#FFF0F5] p-6 font-sans text-[#333]">
      <div className="max-w-3xl mx-auto bg-white shadow-lg p-8 rounded-lg relative">
        <div className="flex justify-between items-center mb-6">
          <Link href="/conflict" className="text-[#B76E79] underline">
            ← Back to Home
          </Link>
          <Link href="/conflict/sessions/talk" className="text-[#B76E79] underline">
            → Go to Talk
          </Link>
        </div>

        <h1 className="text-3xl font-bold text-[#B76E79] mb-4">🕊️ Makeup Ideas</h1>

        <div className="mb-4">
          <label className="block font-semibold text-lg mb-2">Current User:</label>
          <select
            value={currentUser}
            onChange={(e) => setCurrentUser(e.target.value as 'vincent' | 'natalie')}
            className="border px-3 py-2 rounded-md"
          >
            <option value="vincent">Vincent</option>
            <option value="natalie">Natalie</option>
          </select>
        </div>

        {/* Idea proposal only if no idea chosen yet */}
        {canProposeIdea && (
          <div className="space-y-3 mb-6">
            <p className="font-semibold">Choose an idea to make up:</p>
            {makeupIdeas.map((idea, idx) => (
              <button
                key={idx}
                onClick={() => handleChooseIdea(idea)}
                className="block w-full text-left px-4 py-2 bg-[#FEEAF2] rounded hover:bg-[#f9dce8]"
              >
                💡 {idea}
              </button>
            ))}
          </div>
        )}

        {/* Show chosen idea */}
        {selectedIdea && (
          <div className="mb-6 p-4 bg-[#FFF5F7] rounded border border-[#FFD6E0]">
            <h2 className="text-lg font-semibold mb-2">💖 Proposed Idea:</h2>
            <p>{selectedIdea}</p>
            <p className="text-sm text-gray-600 mt-1 italic">Proposed by: {proposer}</p>
          </div>
        )}

        {/* Non-proposer can agree/disagree if idea proposed and no decision yet */}
        {selectedIdea && !isProposer && agreed === null && (
          <div className="space-x-4 mb-6">
            <button
              onClick={handleAgree}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Agree
            </button>
            <button
              onClick={handleDisagree}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Disagree
            </button>
          </div>
        )}

        {/* If agreed true - show confirmation */}
        {agreed === true && (
          <div className="mb-6 p-4 bg-[#DFF0D8] rounded border border-[#D6E9C6] text-green-700">
            <p>✅ You agreed with the idea!</p>
          </div>
        )}

        {/* If disagreed and final idea chosen, show reason and new idea */}
        {agreed === false && reason && finalIdea && (
          <div className="mb-6 p-4 bg-[#F0F4C3] rounded border border-[#E6EE9C]">
            <p><strong>Disagreement Reason:</strong> {reason}</p>
            <p className="mt-2"><strong>New Suggested Idea:</strong> {finalIdea}</p>
          </div>
        )}

        {/* DONE BUTTON to restart cycle */}
        {(agreed !== null || reason || finalIdea) && (
          <button
            onClick={handleDone}
            className="mt-6 bg-[#B76E79] text-white px-6 py-2 rounded hover:bg-[#a45c67]"
          >
            Done
          </button>
        )}

        {/* Disagree Modal */}
        {showDisagreeModal && (
          <Modal onClose={() => setShowDisagreeModal(false)}>
            <h3 className="text-xl font-semibold mb-3">Why do you disagree?</h3>
            <textarea
              rows={3}
              value={tempReason}
              onChange={(e) => setTempReason(e.target.value)}
              className="w-full p-3 border rounded mb-4"
              placeholder="Enter your reason..."
            />
            <p className="mb-2 font-semibold">Choose a new idea:</p>
            <div className="max-h-48 overflow-auto">
              {makeupIdeas.map((idea, idx) => (
                <button
                  key={idx}
                  onClick={() => setTempNewIdea(idea)}
                  className={`block w-full text-left px-4 py-2 rounded mb-2 ${
                    tempNewIdea === idea ? 'bg-[#E3F2FD]' : 'bg-[#f0f0f0]'
                  } hover:bg-[#D0E9FC]`}
                >
                  💡 {idea}
                </button>
              ))}
            </div>
            <button
              onClick={handleSubmitDisagree}
              className="mt-4 w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
            >
              Submit
            </button>
          </Modal>
        )}
      </div>
    </main>
  );
}
