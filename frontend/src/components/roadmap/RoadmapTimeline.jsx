import React from 'react';
import WeekCard from './WeekCard';

// RoadmapTimeline is a simple layout component to display the weekly roadmap.
//
// Future enhancements:
// - Vertical or horizontal timeline visualization.
// - Current week highlight.
// - Scroll snapping or pagination for long plans.

const RoadmapTimeline = ({ weeks }) => {
  const safeWeeks = weeks || [];

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {safeWeeks.map((week) => (
        <WeekCard key={week.weekNumber} week={week} />
      ))}
    </div>
  );
};

export default RoadmapTimeline;

//
