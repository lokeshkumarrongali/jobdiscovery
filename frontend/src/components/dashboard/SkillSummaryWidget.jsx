import React from 'react';

// SkillSummaryWidget
//
// Shows a compact snapshot of the user’s key skills.
// Props (placeholder):
// - totalSkills: number
// - topSkills: string[]
//
// TODO: Replace with real data from DashboardContext.
// TODO: Add charts later (e.g., bar chart by category) using Recharts.

const SkillSummaryWidget = ({ totalSkills = 0, topSkills = [] }) => {
  const effectiveTopSkills = topSkills.length
    ? topSkills
    : ['Communication (placeholder)', 'Basic Computer Usage'];

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 text-sm">
      <h2 className="text-sm font-semibold text-slate-900">Skill summary</h2>
      <p className="text-xs text-slate-600">
        {totalSkills || effectiveTopSkills.length} skills detected (placeholder).
      </p>
      <ul className="mt-1 list-disc list-inside text-slate-700">
        {effectiveTopSkills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
};

export default SkillSummaryWidget;

//
