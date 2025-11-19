import React from 'react';

import SkillCategoryBox from './SkillCategoryBox';

// High-level summary card for the user's inferred skill profile.
//
// Future behavior:
// - Accept structured skill data and display a human-friendly snapshot.
// - Show how this profile feeds into role recommendations and roadmaps.
// - Provide actions like "Edit", "Confirm", and "See recommended roles".

const SkillSummaryCard = ({
  technicalSkills = [],
  softSkills = [],
  interests = [],
  experienceLevel = null,
}) => {
  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-4 text-sm">
      <h2 className="text-lg font-medium text-slate-50">Your skill profile (preview)</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SkillCategoryBox title="Technical skills" skills={technicalSkills} />
        <SkillCategoryBox title="Soft skills" skills={softSkills} />
        <SkillCategoryBox title="Interests" skills={interests} />

        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-100">Experience level</h3>
          <p className="inline-flex items-center px-2 py-1 rounded-full bg-slate-800 text-slate-100 text-xs border border-slate-700">
            {experienceLevel || 'Not inferred yet (placeholder)'}
          </p>
        </div>
      </div>

      {/* TODO: Add CTA buttons such as "Confirm profile" and "See role matches". */}
    </div>
  );
};

export default SkillSummaryCard;
