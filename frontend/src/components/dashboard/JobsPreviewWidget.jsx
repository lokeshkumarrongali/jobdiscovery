import React from 'react';

// JobsPreviewWidget
//
// Shows a small preview of recommended or saved jobs.
// Props (placeholder):
// - jobs: array of { title, company, location }

const JobsPreviewWidget = ({ jobs = [] }) => {
  const effectiveJobs =
    jobs.length > 0
      ? jobs
      : [
          {
            title: 'Customer Support Executive (placeholder)',
            company: 'Acme Support Services',
            location: 'Bangalore',
          },
          {
            title: 'Retail Associate (placeholder)',
            company: 'Neighborhood Mart',
            location: 'Nearby City',
          },
        ];

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 text-sm space-y-2">
      <h2 className="text-sm font-semibold text-slate-900">Jobs preview</h2>
      {/* TODO: Add matchScore + reasoning once AI matching is live. */}
      <ul className="space-y-1">
        {effectiveJobs.map((job, idx) => (
          <li key={`${job.title}-${idx}`} className="text-xs text-slate-700">
            <span className="font-medium">{job.title}</span> at {job.company} — {job.location}
          </li>
        ))}
      </ul>
      {/* TODO: Add link to /jobs for full recommendations list. */}
    </section>
  );
};

export default JobsPreviewWidget;

//
