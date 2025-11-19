import React from 'react';
import JobMatchBadge from './JobMatchBadge';

// JobCard shows a compact view of a single job opportunity.
//
// Props (placeholder):
// - job: {
//     jobId,
//     title,
//     company,
//     location,
//     salary,
//     matchScore?,
//     matchBucket?,
//   }
// - onSave(jobId)
// - onApply(jobId)
//
// Future improvements:
// - Visual matchScore bar.
// - Tooltip or modal to show detailed reasoning.
// - Integration with a JobDetailsBox on click.

const JobCard = ({ job, onSave, onApply }) => {
  const handleSave = () => {
    if (onSave) onSave(job.jobId);
  };

  const handleApply = () => {
    if (onApply) onApply(job.jobId);
  };

  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm text-sm space-y-2">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-gray-900">{job.title}</h3>
          <p className="text-xs text-gray-600">{job.company}</p>
          <p className="text-xs text-gray-500">{job.location}</p>
        </div>
        <JobMatchBadge
          matchBucket={job.matchBucket}
          matchScore={job.matchScore}
        />
      </div>

      {job.salary && (
        <p className="text-xs text-gray-700">Salary: {job.salary}</p>
      )}

      <div className="flex items-center justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={handleSave}
          className="px-3 py-1.5 rounded text-xs font-medium bg-gray-100 text-gray-800 hover:bg-gray-200"
        >
          Save Job
        </button>
        <button
          type="button"
          onClick={handleApply}
          className="px-3 py-1.5 rounded text-xs font-medium bg-blue-600 text-white hover:bg-blue-700"
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default JobCard;

//
