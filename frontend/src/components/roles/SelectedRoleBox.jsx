import React from 'react';

// Compact summary of the user’s final chosen role.
//
// This component will act as the bridge to:
// - Roadmap generation (Part 5), where the chosen role drives learning paths.
// - Job recommendation flows, where we search for openings aligned to this role.

const SelectedRoleBox = ({ selectedRole }) => {
  return (
    <div className="border rounded-lg p-4 bg-gray-50 text-sm flex items-center justify-between">
      <div>
        <h2 className="text-sm font-semibold text-gray-800">Selected role</h2>
        {selectedRole ? (
          <p className="mt-1 text-gray-700">{selectedRole}</p>
        ) : (
          <p className="mt-1 text-gray-500">
            {/* TODO: Once integrated, show a short explanation of how this role will be used to generate a roadmap and job matches. */}
            You have not selected a role yet. Choose one from the suggestions
            above to proceed.
          </p>
        )}
      </div>
      {/* TODO: Add a CTA like "Continue to Roadmap" once Part 5 is implemented. */}
    </div>
  );
};

export default SelectedRoleBox;

//
