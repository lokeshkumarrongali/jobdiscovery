import React from 'react';

// Small badge used to display the job family / category of a role.
//
// Example categories for Indian blue/grey-collar focus:
// - "Customer Service"
// - "Retail"
// - "Back Office"
// - "Field Operations"
// - "Technician"
//
// Future enhancements:
// - Map categories to colors (e.g., customer-facing vs. back-office).
// - Add icons for quick visual recognition.
// - Localize labels while keeping internal category keys stable.

const RoleCategoryBadge = ({ category }) => {
  if (!category) return null;

  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-blue-50 text-blue-700">
      {category}
    </span>
  );
};

export default RoleCategoryBadge;

//
