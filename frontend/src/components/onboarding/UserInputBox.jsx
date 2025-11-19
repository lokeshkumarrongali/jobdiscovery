import { useState } from 'react';

const UserInputBox = ({ onSubmit }) => {
  const [value, setValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!value.trim()) return;

    onSubmit?.(value);
    setValue('');
  };

  const handleStartVoice = () => {
    if (isRecording) {
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn('Speech recognition not supported in this browser.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsRecording(true);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript || '';
      setValue((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };

    recognition.start();
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3">
      <input
        className="flex-1 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none"
        placeholder="Type your response here or use the mic..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button
        type="button"
        onClick={handleStartVoice}
        className={`rounded-full border px-4 py-3 text-sm font-medium ${
          isRecording
            ? 'border-red-500 text-red-600 bg-red-50'
            : 'border-slate-200 text-slate-600 bg-white hover:bg-slate-50'
        }`}
        aria-pressed={isRecording}
        aria-label="Start voice input"
      >
        {isRecording ? 'Listening…' : '🎙'}
      </button>
      <button
        type="submit"
        className="rounded-full bg-indigo-600 px-5 py-3 text-sm font-medium text-white hover:bg-indigo-500"
      >
        Send
      </button>
    </form>
  );
};

export default UserInputBox;
