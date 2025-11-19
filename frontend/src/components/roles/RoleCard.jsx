import React from 'react';
import RoleCategoryBadge from './RoleCategoryBadge';

// Simple card to display an individual role suggestion.
//
// Props (placeholder):
// - role: {
//     roleName,
//     category?,
//     fitScore?,
//     fitBucket?,
//     reasoning?,
//   }
// - isSelected: boolean indicating if this role is currently chosen.
// - onSelect: function(roleName) -> void.
//
// Later enhancements:
// - Show numeric fitScore as a progress bar or badge.
// - Use color-coding for Best Fit / Good Fit / Stretch.
// - Include small icons for Indian job categories (e.g., delivery, retail).

const bucketStyles = {
  'Best Fit': 'bg-emerald-100 text-emerald-700 border-emerald-200',
  'Good Fit': 'bg-sky-100 text-sky-700 border-sky-200',
  Stretch: 'bg-amber-100 text-amber-700 border-amber-200',
};

const RoleCard = ({ role, isSelected, onSelect }) => {
  const handleClick = () => {
    if (onSelect && role?.roleName) {
      onSelect(role.roleName);
    }
  };

  return (
    <div
      className={`border rounded-lg p-4 text-sm space-y-2 ${
        isSelected ? 'border-blue-600 ring-1 ring-blue-200' : 'border-gray-200'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-gray-900">{role.roleName}</h3>
          {role.category && <RoleCategoryBadge category={role.category} />}
        </div>
        {typeof role.fitScore === 'number' && (
          <span className="text-xs text-gray-500">
            {/* TODO: Replace plain text with a visual indicator (e.g., chip or progress bar). */}
            Fit score: {(role.fitScore * 100).toFixed(0)}%
          </span>
        )}
      </div>

      {role.fitBucket && (
        <span
          className={`inline-flex items-center px-2 py-0.5 text-[11px] font-semibold tracking-wide rounded-full border ${
            bucketStyles[role.fitBucket] ?? 'bg-slate-100 text-slate-700 border-slate-200'
          }`}
        >
          {role.fitBucket}
        </span>
      )}

      {role.constraintsSummary && (
        <p className="text-xs text-slate-500">
          <span className="font-semibold text-slate-700">Constraints: </span>
          {role.constraintsSummary}
        </p>
      )}

      {role.reasoning && (
        <p className="text-xs text-gray-600" title={role.reasoning}>
          {/* TODO: Consider localized, simplified language for low-literacy users. */}
          {role.reasoning}
        </p>
      )}

      <button
        type="button"
        onClick={handleClick}
        className={`mt-2 inline-flex items-center px-3 py-1.5 rounded text-xs font-medium ${
          isSelected
            ? 'bg-blue-600 text-white'
            : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
        }`}
      >
        {isSelected ? 'Selected' : 'Select this role'}
      </button>
    </div>
  );
};

export default RoleCard;

//
