import React, { createContext, useContext, useState } from 'react';
// import { askMentor } from '../services/mentorApi';

// MentorContext (placeholder only).
//
// Manages the local state of the Mentor chat experience.
// - messages: simple array of { from: 'user' | 'mentor', text }.
// - lastIntent: string label inferred in the future.
// - loading: boolean while waiting for a mentor reply.
// - sendMessage(text): will later call the /ai/ask endpoint.

const MentorContext = createContext({
  messages: [],
  lastIntent: null,
  loading: false,
  sendMessage: () => {},
});

export const MentorProvider = ({ children }) => {
  const [messages, setMessages] = useState([
    {
      from: 'mentor',
      text: 'Hi! I am your AI mentor. Ask me about skills, roles, roadmap, or jobs. (placeholder)',
    },
  ]);
  const [lastIntent, setLastIntent] = useState(null);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text) => {
    if (!text) return;
    setMessages((prev) => [...prev, { from: 'user', text }]);
    setLoading(true);

    // TODO: Replace with real API call:
    // const { data } = await askMentor(text);
    // setMessages([...prev, { from: 'mentor', text: data.reply }]);

    // For now, respond with a static placeholder.
    setMessages((prev) => [
      ...prev,
      {
        from: 'mentor',
        text:
          'This is a placeholder response. Later, I will use your skills, selected role, roadmap, and jobs to guide you.',
      },
    ]);
    setLastIntent('general-question');
    setLoading(false);
  };

  return (
    <MentorContext.Provider value={{ messages, lastIntent, loading, sendMessage }}>
      {children}
    </MentorContext.Provider>
  );
};

export const useMentor = () => useContext(MentorContext);

//
