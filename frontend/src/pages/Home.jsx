import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate('/onboarding');
  };

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-center px-4">
      <section className="max-w-2xl space-y-6">
        <header>
          <p className="text-sm uppercase tracking-[0.4em] text-slate-500">Guidance Portal</p>
          <h1 className="mt-2 text-4xl font-semibold text-slate-900">
            AI-powered mentoring for your job-readiness journey
          </h1>
          <p className="mt-4 text-slate-600">
            {/* TODO: Replace copy once conversational onboarding experience is built */}
            Centralize onboarding, skill extraction, role recommendations, and
            personalized job roadmaps in one place.
          </p>
        </header>

        <div className="flex justify-center">
          {/* TODO: Attach navigation once user state exists */}
          <button
            onClick={handleContinue}
            className="px-6 py-3 rounded-md bg-indigo-600 text-white shadow hover:bg-indigo-500"
          >
            Continue
          </button>
        </div>
      </section>
    </main>
  );
};

export default Home;
