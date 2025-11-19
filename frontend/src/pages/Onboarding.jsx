import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import { useOnboarding } from '../context/OnboardingContext';
import ChatBubble from '../components/onboarding/ChatBubble';
import UserInputBox from '../components/onboarding/UserInputBox';
import QuestionCard from '../components/onboarding/QuestionCard';

const Onboarding = () => {
  const {
    onboardingState,
    currentQuestion,
    answers,
    constraints,
    startOnboarding,
    sendAnswer,
    resetOnboarding,
    updateConstraints,
    toggleMobilityConstraint,
  } = useOnboarding();
  const navigate = useNavigate();

  useEffect(() => {
    if (onboardingState === 'completed') {
      navigate('/skills');
    }
  }, [onboardingState, navigate]);

  const fallbackQuestion = useMemo(
    () =>
      currentQuestion || {
        id: 'placeholder-question',
        text: 'Tell us a bit about your career goals so we can personalize guidance.',
      },
    [currentQuestion]
  );

  return (
    <main className="min-h-screen bg-white px-4 py-10">
      <section className="mx-auto max-w-4xl space-y-8">
        <header className="space-y-2">
          <p className="text-sm font-semibold text-indigo-600">Conversational Onboarding</p>
          <h1 className="text-3xl font-semibold text-slate-900">Guided intake placeholder</h1>
          <p className="text-slate-600">
            {/* TODO: Replace copy with dynamic summary of onboarding progress */}
            This flow will collect goals, skills, and constraints using AI-generated questions before
            generating roadmaps.
          </p>

          <div className="flex gap-3">
            <button
              type="button"
              className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-indigo-500"
              onClick={startOnboarding}
            >
              Start Onboarding
            </button>
            <button
              type="button"
              className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
              onClick={resetOnboarding}
            >
              Reset
            </button>
          </div>
        </header>

        <div className="space-y-6">
          <QuestionCard question={fallbackQuestion} state={onboardingState} />

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-4">
            <div className="space-y-3">
              {answers.map((entry) => (
                <ChatBubble key={entry.id} role="user" question={entry.question} answer={entry.answer} />
              ))}
            </div>

            <UserInputBox
              onSubmit={(value) => {
                console.info('Submitting placeholder answer', value);
                sendAnswer(value);
              }}
            />
            {/* TODO: Add loading states for AI responses */}
            {/* TODO: Add multilingual support later */}
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-6 space-y-4">
            <h3 className="text-sm font-semibold text-slate-900">Constraints we should respect</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="flex flex-col text-sm text-slate-700">
                Preferred location
                <select
                  className="mt-1 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  value={constraints?.preferredLocation ?? 'Any'}
                  onChange={(event) => updateConstraints({ preferredLocation: event.target.value })}
                >
                  {['Any', 'Bangalore', 'Remote', 'Hyderabad', 'Pune'].map((location) => (
                    <option value={location} key={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col text-sm text-slate-700">
                Education level
                <select
                  className="mt-1 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  value={constraints?.educationLevel ?? 'Any'}
                  onChange={(event) => updateConstraints({ educationLevel: event.target.value })}
                >
                  {['Any', '10th', '12th', 'Graduate', 'Other'].map((level) => (
                    <option value={level} key={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col text-sm text-slate-700">
                Desired salary range (₹)
                <div className="mt-1 flex gap-2">
                  <input
                    type="number"
                    min={0}
                    placeholder="Min"
                    className="w-1/2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    value={constraints?.salaryRange?.min || ''}
                    onChange={(event) =>
                      updateConstraints({
                        salaryRange: {
                          ...constraints.salaryRange,
                          min: Number(event.target.value) || 0,
                        },
                      })
                    }
                  />
                  <input
                    type="number"
                    min={0}
                    placeholder="Max"
                    className="w-1/2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    value={constraints?.salaryRange?.max || ''}
                    onChange={(event) =>
                      updateConstraints({
                        salaryRange: {
                          ...constraints.salaryRange,
                          max: Number(event.target.value) || 0,
                        },
                      })
                    }
                  />
                </div>
              </label>

              <label className="flex flex-col text-sm text-slate-700">
                Shift preference
                <select
                  className="mt-1 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  value={constraints?.shiftPreference ?? 'flexible'}
                  onChange={(event) => updateConstraints({ shiftPreference: event.target.value })}
                >
                  {['flexible', 'day', 'night'].map((shift) => (
                    <option value={shift} key={shift}>
                      {shift}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Mobility constraints
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {[
                  { label: 'Wheelchair accessible', value: 'wheelchair' },
                  { label: 'Avoid heavy lifting', value: 'no-heavy-lifting' },
                  { label: 'No long travel', value: 'no-travel' },
                ].map((option) => {
                  const isActive = constraints?.mobilityConstraints?.includes(option.value);
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => toggleMobilityConstraint(option.value)}
                      className={`rounded-full border px-3 py-1 text-xs font-medium transition focus:outline-none ${
                        isActive
                          ? 'border-indigo-600 bg-indigo-600/10 text-indigo-700'
                          : 'border-slate-300 bg-white text-slate-600'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Onboarding;
