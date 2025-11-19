import React from 'react';
import { useNavigate } from 'react-router-dom';

import { useOnboarding } from '../context/OnboardingContext';
import { useSkill } from '../context/SkillContext';
// import { SkillSummaryCard } from '../components/skills/SkillSummaryCard';

const SkillExtraction = () => {
  const { answers, constraints } = useOnboarding();
  const { skillState, technicalSkills, softSkills, inferredInterests, experienceLevel, extract, persistProfile } =
    useSkill();
  const navigate = useNavigate();

  const dummySkills = {
    technicalSkills: ['React (placeholder)', 'Node.js (placeholder)'],
    softSkills: ['Communication (placeholder)'],
    interests: ['Web development (placeholder)'],
    experienceLevel: 'beginner',
  };

  const hasExtractedSkills =
    technicalSkills.length > 0 || softSkills.length > 0 || inferredInterests.length > 0;

  const handleExtractSkills = async () => {
    const snapshot = await extract(answers);
    await persistProfile({ snapshot, constraints });
    navigate('/roles');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">Skill Extraction</h1>
          <p className="text-slate-300 text-sm">
            This screen will summarise your conversational answers and convert them into a structured skill profile
            that can power recommendations.
          </p>
        </header>

        <section className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3">
          <h2 className="text-lg font-medium">Your onboarding answers (summary)</h2>
          {/* TODO: Render a more friendly summary of answers instead of raw JSON. */}
          {answers && answers.length > 0 ? (
            <ul className="text-sm text-slate-200 space-y-1 max-h-48 overflow-y-auto">
              {answers.map((answer, index) => (
                <li key={index} className="border-b border-slate-800/60 pb-1 last:border-none">
                  <span className="font-medium">Q{index + 1}:</span>{' '}
                  <span>{answer.answer}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-400">
              No answers available yet. After completing onboarding, this section will show a brief summary of what you
              shared so that the AI can extract skills from it.
            </p>
          )}
        </section>

        <section className="flex items-center justify-between gap-4">
          <p className="text-sm text-slate-300 max-w-xl">
            When you click the button below, the system will (in a later part) send your answers to an AI service, which
            will identify skills, interests, and experience indicators.
          </p>
          <button
            type="button"
            onClick={handleExtractSkills}
            className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-medium shadow-md"
          >
            Extract Skills
          </button>
        </section>

        <section className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-4">
          <h2 className="text-lg font-medium">Detected skills (preview)</h2>

          <p className="text-xs text-slate-400">
            Status: <span className="font-semibold text-slate-200">{skillState}</span>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h3 className="font-semibold mb-1">Technical skills</h3>
              <ul className="flex flex-wrap gap-1">
                {(hasExtractedSkills ? technicalSkills : dummySkills.technicalSkills).map((skill) => (
                  <li
                    key={skill}
                    className="px-2 py-1 rounded-full bg-slate-800 text-slate-100 text-xs border border-slate-700"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-1">Soft skills</h3>
              <ul className="flex flex-wrap gap-1">
                {(hasExtractedSkills ? softSkills : dummySkills.softSkills).map((skill) => (
                  <li
                    key={skill}
                    className="px-2 py-1 rounded-full bg-slate-800 text-slate-100 text-xs border border-slate-700"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-1">Interests</h3>
              <ul className="flex flex-wrap gap-1">
                {(hasExtractedSkills ? inferredInterests : dummySkills.interests).map((interest) => (
                  <li
                    key={interest}
                    className="px-2 py-1 rounded-full bg-slate-800 text-slate-100 text-xs border border-slate-700"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-1">Experience level</h3>
              <p className="inline-flex items-center px-2 py-1 rounded-full bg-slate-800 text-slate-100 text-xs border border-slate-700">
                {hasExtractedSkills && experienceLevel ? experienceLevel : dummySkills.experienceLevel}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SkillExtraction;
