import React, { useState } from 'react';
import MentorChatModal from './MentorChatModal';

// MentorChatWidget
//
// Floating button that opens the AI Mentor chat modal.
// Intended to be rendered on the Dashboard (and optionally other screens).

const MentorChatWidget = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700"
      >
        {/* TODO: Replace with an icon (e.g., chat bubble) from a UI library. */}
        ?
      </button>
      <MentorChatModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default MentorChatWidget;

//
