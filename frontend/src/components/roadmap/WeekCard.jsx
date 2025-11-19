import React from 'react';
import TaskItem from './TaskItem';

// WeekCard renders one week in the roadmap.
//
// Props (placeholder):
// - week: {
//     weekNumber,
//     title,
//     modules?: string[],
//     tasks?: string[] | Task-like objects,
//   }
//
// Future improvements:
// - Collapsible content for modules and tasks.
// - Progress bar per week (e.g., % of tasks completed).
// - Visual "completed" state when all tasks done.

const WeekCard = ({ week }) => {
  const { weekNumber, title, modules = [], tasks = [] } = week || {};

  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm space-y-3 text-sm">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">
          Week {weekNumber}: {title}
        </h3>
        {/* TODO: Add a small progress indicator (e.g., circle or bar) here. */}
      </div>

      {modules.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-700">Modules</p>
          <ul className="mt-1 list-disc list-inside text-gray-700">
            {modules.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      )}

      {tasks.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-700">Practice tasks</p>
          <div className="mt-1 space-y-1">
            {tasks.map((t) => (
              <TaskItem key={typeof t === 'string' ? t : t.title} task={t} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WeekCard;

//
