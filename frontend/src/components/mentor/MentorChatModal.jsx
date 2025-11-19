import React, { useState } from 'react';
import { useMentor } from '../../context/MentorContext';

// MentorChatModal
//
// A simple modal showing the mentor conversation and input box.
// TODO: Replace hardcoded replies with API-powered mentor responses.
// TODO: Add contextual tooltips for low-literacy users.

const MentorChatModal = ({ isOpen, onClose }) => {
  const { messages, loading, sendMessage } = useMentor();
  const [input, setInput] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage(input.trim());
    setInput('');
  };

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-end sm:items-center sm:justify-center bg-black/40">
      <div className="w-full max-w-md rounded-t-2xl sm:rounded-2xl bg-white shadow-lg flex flex-col max-h-[80vh]">
        <header className="flex items-center justify-between px-4 py-3 border-b">
          <h2 className="text-sm font-semibold">AI Mentor (Placeholder)</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-xs text-slate-500 hover:text-slate-700"
          >
            Close
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2 text-xs">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`rounded-lg px-3 py-2 max-w-[80%] ${
                  msg.from === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-800'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {loading && <p className="text-[11px] text-slate-500">Mentor is thinking...</p>}
        </div>

        <form onSubmit={handleSubmit} className="border-t px-3 py-2 flex items-center gap-2">
          <input
            type="text"
            className="flex-1 border rounded-md px-2 py-1 text-xs outline-none focus:ring-1 focus:ring-blue-500"
            placeholder="Ask the mentor anything about your journey..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            className="px-3 py-1.5 rounded-md bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 disabled:opacity-60"
            disabled={loading}
          >
            {loading ? 'Asking...' : 'Ask Mentor'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default MentorChatModal;

//
