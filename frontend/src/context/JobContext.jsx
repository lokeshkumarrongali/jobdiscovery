import React, { createContext, useContext, useState } from 'react';
import { getJobMatches, saveJob, getSavedJobs, applyToJob } from '../services/jobApi';

// JobContext (placeholder only).
//
// Manages client-side state for:
// - jobMatches: recommended jobs list.
// - savedJobs: list of saved/applied jobs.
// - status: 'idle' | 'loading' | 'ready' | 'error'.
//
// In a later phase, this context can call jobApi functions to talk to the
// backend; for now, it uses local dummy data.

const JobContext = createContext({
  jobMatches: [],
  savedJobs: [],
  status: 'idle',
  fetchMatches: () => {},
  save: () => {},
  fetchSaved: () => {},
  apply: () => {},
});

export const JobProvider = ({ children }) => {
  const [jobMatches, setJobMatches] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [status, setStatus] = useState('idle');

  const fetchMatches = async () => {
    setStatus('loading');
    const fallback = [
      {
        jobId: 'job-1',
        title: 'Customer Support Executive (placeholder)',
        company: 'Acme Support Services',
        location: 'Bangalore',
        salary: '₹15,000 - ₹22,000 / month',
        matchScore: 0.9,
        matchBucket: 'High',
      },
    ];

    try {
      const response = await getJobMatches();
      const jobs = response?.data?.jobs || fallback;
      const mapped = jobs.map((job) => ({
        jobId: job.jobId,
        title: job.title,
        company: job.company,
        location: job.location,
        salary:
          job.salary ||
          (job.salaryRange
            ? `₹${job.salaryRange.min} - ₹${job.salaryRange.max} / month`
            : undefined),
        matchScore: job.matchScore,
        matchBucket: job.matchBucket,
      }));
      setJobMatches(mapped);
      setStatus('ready');
    } catch (error) {
      console.error('JobContext.fetchMatches error, using fallback jobs:', error);
      setJobMatches(fallback);
      setStatus('ready');
    }
  };

  const save = async (jobId) => {
    if (!jobId) return;
    const existing = savedJobs.find((j) => j.jobId === jobId);
    if (existing) return;
    const job = jobMatches.find((j) => j.jobId === jobId) || { jobId, title: jobId };
    setSavedJobs((current) => [...current, job]);
    try {
      await saveJob(jobId);
    } catch (error) {
      console.error('JobContext.save saveJob error (state updated locally):', error);
    }
  };

  const fetchSaved = async () => {
    try {
      const response = await getSavedJobs();
      const saved = response?.data?.saved || [];
      setSavedJobs(saved.map((s) => ({ jobId: s.jobId, title: s.jobId })));
    } catch (error) {
      console.error('JobContext.fetchSaved error:', error);
    }
  };

  const apply = async (jobId) => {
    try {
      await applyToJob(jobId);
    } catch (error) {
      console.error('JobContext.apply applyToJob error:', error);
    }
  };

  return (
    <JobContext.Provider
      value={{ jobMatches, savedJobs, status, fetchMatches, save, fetchSaved, apply }}
    >
      {children}
    </JobContext.Provider>
  );
};

export const useJob = () => useContext(JobContext);

//
