import React, { useEffect } from 'react';
import { useJob } from '../context/JobContext';
import { useRole } from '../context/RoleContext';
import JobCard from '../components/jobs/JobCard';

const JobMatch = () => {
  const { jobMatches, savedJobs, fetchMatches, save, apply, status } = useJob();
  const { selectedRole } = useRole();

  useEffect(() => {
    fetchMatches();
  }, [fetchMatches]);

  const handleLoadMatches = () => {
    // TODO: In a later phase, this should pass selectedRole + skills + constraints.
    fetchMatches();
  };

  const handleSave = (jobId) => {
    save(jobId);
  };

  const handleApply = (jobId) => {
    apply(jobId);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">Recommended Jobs for You</h1>
        <p className="text-sm text-gray-600">
          This page will eventually show AI-powered job recommendations based on
          your skills, selected role, constraints, and roadmap progress. For
          now, it uses static placeholder data so we can build the full flow.
        </p>
        <p className="text-xs text-gray-500">
          Selected role: <span className="font-semibold">{selectedRole || 'Not selected (placeholder)'}</span>
        </p>
      </header>

      <section className="flex items-center justify-between gap-4 bg-white border rounded-lg p-4">
        <div>
          <h2 className="text-sm font-semibold text-gray-800">Job matches</h2>
          <p className="mt-1 text-xs text-gray-500">
            {/* TODO: Replace dummy job list with API results. */}
            Load matches based on your selected role and skill profile.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLoadMatches}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-60"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Loading...' : 'Load Job Matches'}
        </button>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Recommended Jobs</h2>
        <p className="text-xs text-gray-500">
          {/* TODO: Add matchScore + reasoning when AI logic arrives. */}
          These recommendations are placeholders. Later, they will be ordered
          by matchScore and show simple explanations of why each job fits you.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {(jobMatches.length
            ? jobMatches
            : [
                {
                  jobId: 'job-1',
                  title: 'Customer Support Executive (placeholder)',
                  company: 'Acme Support Services',
                  location: 'Bangalore',
                  salary: '₹15,000 - ₹22,000 / month',
                  matchScore: 0.9,
                  matchBucket: 'High',
                },
                {
                  jobId: 'job-2',
                  title: 'Retail Associate (placeholder)',
                  company: 'Neighborhood Mart',
                  location: 'Nearby City',
                  salary: '₹12,000 - ₹18,000 / month',
                  matchScore: 0.7,
                  matchBucket: 'Medium',
                },
              ]
          ).map((job) => (
            <JobCard
              key={job.jobId}
              job={job}
              onSave={handleSave}
              onApply={handleApply}
            />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Saved Jobs</h2>
        <p className="text-xs text-gray-500">
          {/* TODO: Replace with actual saved jobs from backend and include application status. */}
          Jobs you bookmark or apply to will appear here in future versions.
        </p>
        <ul className="text-sm text-gray-700 list-disc list-inside">
          {(savedJobs.length ? savedJobs : [{ jobId: 'job-1', title: 'Customer Support Executive (placeholder)' }]).map(
            (job) => (
              <li key={job.jobId}>{job.title}</li>
            )
          )}
        </ul>
      </section>
    </div>
  );
};

export default JobMatch;

//
