const QuestionCard = ({ question, state }) => {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Next Question</p>
      <h2 className="mt-2 text-2xl font-semibold text-slate-900">
        {question?.text || 'Question placeholder pending API output'}
      </h2>
      <p className="mt-3 text-sm text-slate-500">
        {/* TODO: Replace with AI-generated descriptions and hints */}
        We will adapt questions based on your answers to uncover goals, strengths, and constraints.
      </p>
      <div className="mt-4 text-xs text-slate-500">
        Status: <span className="font-semibold text-slate-700">{state}</span>
      </div>
    </article>
  );
};

export default QuestionCard;
