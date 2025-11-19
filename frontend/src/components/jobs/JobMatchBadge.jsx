import React from 'react';

// JobMatchBadge displays a simple label for match quality.
//
// Props:
// - matchBucket: 'High' | 'Medium' | 'Low' (or undefined).
// - matchScore: optional numeric score (0-1 or 0-100) for future use.
//
// Future enhancements:
// - Render a small progress ring or bar based on matchScore.
// - Use tooltips to show textual reasoning from the matching engine.

const JobMatchBadge = ({ matchBucket, matchScore }) => {
  if (!matchBucket) return null;

  let colorClasses = 'bg-gray-100 text-gray-800';
  if (matchBucket === 'High') colorClasses = 'bg-green-100 text-green-800';
  if (matchBucket === 'Medium') colorClasses = 'bg-yellow-100 text-yellow-800';
  if (matchBucket === 'Low') colorClasses = 'bg-red-100 text-red-800';

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${colorClasses}`}
    >
      {matchBucket} match
    </span>
  );
};

export default JobMatchBadge;

//
