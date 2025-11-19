import React from 'react';

// TaskItem renders a single practical task or learning activity.
//
// Props (placeholder):
// - task: string | { title: string, type?: string }
//
// Future enhancements:
// - Checkbox to mark completion.
// - Icons for task types (practice, project, resource, etc.).
// - Links to external resources when applicable.

const TaskItem = ({ task }) => {
  const text = typeof task === 'string' ? task : task?.title;

  return <div className="text-xs text-gray-700">• {text}</div>;
};

export default TaskItem;

//
