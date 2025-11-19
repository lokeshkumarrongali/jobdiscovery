import React from 'react';

// JobDetailsBox shows an expanded view of a job.
//
// This component is intentionally minimal for now, but in future it can be
// used inside a modal or side panel to show:
// - full job description,
// - key requirements and responsibilities,
// - benefits and work conditions.

const JobDetailsBox = ({ job, onSave, onApply }) => {
  if (!job) return null;

  return (
    <div className="border rounded-lg p-4 bg-white text-sm space-y-3">
      <div>
        <h2 className="text-base font-semibold text-gray-900">{job.title}</h2>
        <p className="text-xs text-gray-600">{job.company}</p>
        <p className="text-xs text-gray-500">{job.location}</p>
      </div>

      {/* TODO: Add rich job description and requirements here. */}
      <p className="text-xs text-gray-700">
        Detailed job description will appear here in a future version.
      </p>

      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => onSave && onSave(job.jobId)}
          className="px-3 py-1.5 rounded text-xs font-medium bg-gray-100 text-gray-800 hover:bg-gray-200"
        >
          Save Job
        </button>
        <button
          type="button"
          onClick={() => onApply && onApply(job.jobId)}
          className="px-3 py-1.5 rounded text-xs font-medium bg-blue-600 text-white hover:bg-blue-700"
        >
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default JobDetailsBox;

//
