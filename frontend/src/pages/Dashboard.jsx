import React, { useEffect } from 'react';
import { useDashboard } from '../context/DashboardContext';
import SkillSummaryWidget from '../components/dashboard/SkillSummaryWidget';
import RoleSummaryWidget from '../components/dashboard/RoleSummaryWidget';
import RoadmapProgressWidget from '../components/dashboard/RoadmapProgressWidget';
import JobsPreviewWidget from '../components/dashboard/JobsPreviewWidget';
import MentorChatWidget from '../components/mentor/MentorChatWidget';

const cards = [
  { title: 'Skills', description: 'Detected strengths and gap tracking placeholder.' },
  { title: 'Roles', description: 'Suggested job-role matches placeholder.' },
  { title: 'Roadmap', description: 'Milestone planner placeholder.' },
  { title: 'Jobs', description: 'Job recommendation queue placeholder.' },
];

const Dashboard = () => {
  const { dashboardSummary, status, fetchSummary } = useDashboard();

  useEffect(() => {
    // TODO: Trigger summary fetch on page load once connected to backend.
    fetchSummary();
  }, [fetchSummary]);

  const profile = dashboardSummary?.profile || {};
  const role = dashboardSummary?.role || {};
  const roadmap = dashboardSummary?.roadmap || {};
  const jobs = dashboardSummary?.jobs || {};

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <section className="mx-auto max-w-5xl space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold text-slate-900">Welcome back, User!</h1>
          <p className="text-slate-600">
            {/* TODO: Replace dummy summary with backend data from DashboardContext. */}
            This screen brings together your skills, chosen role, roadmap, and job
            opportunities into a single place.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <SkillSummaryWidget
            totalSkills={profile.totalSkills}
            topSkills={profile.topSkills}
          />

          <RoleSummaryWidget selectedRole={role.selectedRole} />

          <RoadmapProgressWidget
            totalWeeks={roadmap.totalWeeks}
            completedWeeks={roadmap.completedWeeks}
            progressPercent={roadmap.progressPercent}
          />

          <JobsPreviewWidget
            jobs={Array.isArray(jobs.preview) ? jobs.preview : []}
          />
        </div>

        {/* Legacy placeholder cards remain as a visual hint of planned areas. */}
        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((card) => (
            <article
              key={card.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-xl font-semibold text-slate-900">{card.title}</h2>
              <p className="mt-2 text-slate-600">{card.description}</p>
              {/* TODO: Add weekly progress insights and richer widgets here. */}
            </article>
          ))}
        </div>
      </section>

      {/* Floating mentor chat widget, integrated across the full pipeline via the AI Mentor backend. */}
      <MentorChatWidget />
    </main>
  );
};

export default Dashboard;
