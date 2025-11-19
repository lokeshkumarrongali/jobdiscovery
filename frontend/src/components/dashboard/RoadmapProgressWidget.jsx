import React from 'react';

// RoadmapProgressWidget
//
// Shows a simple progress indicator for the user’s roadmap.
// Props (placeholder):
// - totalWeeks
// - completedWeeks
// - progressPercent

const RoadmapProgressWidget = ({ totalWeeks = 0, completedWeeks = 0, progressPercent = 0 }) => {
  const safeTotal = totalWeeks || 8;
  const safeCompleted = completedWeeks || 2;
  const safePercent = progressPercent || Math.round((safeCompleted / safeTotal) * 100);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 text-sm space-y-2">
      <h2 className="text-sm font-semibold text-slate-900">Roadmap progress</h2>
      <p className="text-xs text-slate-600">
        {/* TODO: Replace with chart-based visualization and weekly insights. */}
        {safeCompleted} of {safeTotal} weeks completed (placeholder) — {safePercent}%
      </p>
      <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full bg-green-500"
          style={{ width: `${Math.min(100, safePercent)}%` }}
        />
      </div>
    </section>
  );
};

export default RoadmapProgressWidget;

//
