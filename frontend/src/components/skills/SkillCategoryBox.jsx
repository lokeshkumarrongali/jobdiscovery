import React from 'react';

import SkillBadge from './SkillBadge';

// Container for a category of skills such as "Technical" or "Soft skills".
//
// Future behavior:
// - Accept a list of skills and render them as removable/editable badges.
// - Show category-specific descriptions or examples for low-literacy users.
// - Support inline add/remove interactions to adjust AI suggestions.

const SkillCategoryBox = ({ title, skills = [] }) => {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
      <div className="flex flex-wrap gap-1">
        {skills.length > 0
          ? skills.map((skill) => <SkillBadge key={skill} label={skill} />)
          : (
            <p className="text-xs text-slate-400">
              {/* TODO: Replace with contextual helper text from the AI later. */}
              No skills detected yet. Once extraction runs, suggested skills will appear here.
            </p>
            )}
      </div>
    </div>
  );
};

export default SkillCategoryBox;
