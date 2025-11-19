import React from 'react';

// Simple visual pill for a single skill label.
//
// Future enhancements:
// - Color-coding by category (e.g., tech vs. soft skills).
// - Icons for common skills (e.g., JS logo, communication icon).
// - Click handlers to allow users to remove or edit skills.

const SkillBadge = ({ label }) => {
  return (
    <span className="inline-flex items-center px-2 py-1 rounded-full bg-slate-800 text-slate-100 text-xs border border-slate-700">
      {label || 'Skill (placeholder)'}
    </span>
  );
};

export default SkillBadge;
