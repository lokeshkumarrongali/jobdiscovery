const ChatBubble = ({ role = 'system', question, answer }) => {
  const isUser = role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-md rounded-2xl px-4 py-3 shadow-sm ${
          isUser ? 'bg-indigo-600 text-white' : 'bg-white text-slate-800 border border-slate-200'
        }`}
      >
        <p className="text-xs uppercase tracking-wide text-slate-500">
          {isUser ? 'You' : 'Guidance Agent'}
        </p>
        <p className="mt-1 text-sm font-medium">{question}</p>
        <p className="mt-1 text-sm">
          {answer}
          {/* TODO: Replace placeholder answer with streaming response */}
        </p>
      </div>
    </div>
  );
};

export default ChatBubble;
