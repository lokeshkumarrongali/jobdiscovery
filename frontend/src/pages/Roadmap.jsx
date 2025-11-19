import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRole } from '../context/RoleContext';
import { useRoadmap } from '../context/RoadmapContext';
import { useSkill } from '../context/SkillContext';
import { useOnboarding } from '../context/OnboardingContext';
import RoadmapTimeline from '../components/roadmap/RoadmapTimeline';

const Roadmap = () => {
  const { selectedRole } = useRole();
  const { weeks, generate, status, summary } = useRoadmap();
  const { experienceLevel } = useSkill();
  const { constraints } = useOnboarding();
  const navigate = useNavigate();

  const handleGenerate = () => {
    generate({
      roleName: selectedRole || 'Customer Support Executive',
      experienceLevel: experienceLevel || 'beginner',
      constraints,
    });
  };

  useEffect(() => {
    if (selectedRole) {
      generate({
        roleName: selectedRole,
        experienceLevel: experienceLevel || 'beginner',
        constraints,
      });
    }
  }, [selectedRole, experienceLevel, constraints, generate]);

  const effectiveWeeks =
    weeks && weeks.length
      ? weeks
      : [
          {
            weekNumber: 1,
            title: 'Week 1: Foundations (placeholder)',
            modules: ['Understand the basics of your chosen role (placeholder)'],
            tasks: ['Watch 1 short video and write 3 key points (placeholder)'],
          },
          {
            weekNumber: 2,
            title: 'Week 2: Practice skills (placeholder)',
            modules: ['Simple practice tasks related to real work (placeholder)'],
            tasks: ['Do 2 mock scenarios with a friend (placeholder)'],
          },
        ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">Job-Ready Roadmap (Placeholder)</h1>
        <p className="text-sm text-gray-600">
          This page will eventually show a personalized 6–12 week learning
          roadmap generated from your selected role. For now, it uses static
          placeholder weeks so we can build the full flow.
        </p>
      </header>

      <section className="bg-white border rounded-lg p-4 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-gray-800">Selected role</h2>
          <p className="mt-1 text-sm text-gray-700">
            {/* TODO: Pull this directly from the Role module once wired end-to-end. */}
            {selectedRole || 'Customer Support Executive (placeholder)'}
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleGenerate}
            className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded hover:bg-green-700 disabled:opacity-50"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Generating...' : 'Generate My Roadmap'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/jobs')}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700"
          >
            View Recommended Jobs
          </button>
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-medium">Weekly roadmap</h2>
          <p className="text-xs text-gray-500">
            {summary
              ? summary.focus
              : 'Each card below represents one week of focused, job-ready practice.'}
          </p>
        </div>

        {summary && (
          <div className="bg-white/80 border border-dashed border-gray-200 rounded-lg p-3 text-sm text-gray-700 space-y-1">
            <p className="text-xs font-semibold text-gray-500">Summary</p>
            <p>
              <span className="font-semibold">Core skills:</span> {summary.coreSkills?.join(', ') || 'General'}
            </p>
            <p>
              <span className="font-semibold">Experience:</span> {summary.experienceLevel}
            </p>
            <p>
              <span className="font-semibold">Constraints:</span> {summary.constraintsSummary}
            </p>
          </div>
        )}

        <RoadmapTimeline weeks={effectiveWeeks} />
      </section>
    </div>
  );
};

export default Roadmap;

//
