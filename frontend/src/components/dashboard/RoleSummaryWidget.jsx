import React from 'react';

// RoleSummaryWidget
//
// Displays the user’s selected role and acts as a bridge between the
// Role Recommendation and Roadmap modules.
// Props (placeholder):
// - selectedRole: string

const RoleSummaryWidget = ({ selectedRole }) => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 text-sm space-y-2">
      <h2 className="text-sm font-semibold text-slate-900">Selected role</h2>
      <p className="text-slate-700">
        {selectedRole || 'Customer Support Executive (placeholder)'}
      </p>
      {/* TODO: Link to /roles or /roadmap for quick navigation. */}
    </section>
  );
};

export default RoleSummaryWidget;

//
