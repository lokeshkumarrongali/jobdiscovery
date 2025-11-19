import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Home from './pages/Home';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import SkillExtraction from './pages/SkillExtraction';
import RoleRecommendation from './pages/RoleRecommendation';
import Roadmap from './pages/Roadmap';
import JobMatch from './pages/JobMatch';
import { OnboardingProvider } from './context/OnboardingContext';
import { SkillProvider } from './context/SkillContext';
import { RoleProvider } from './context/RoleContext';
import { RoadmapProvider } from './context/RoadmapContext';
import { JobProvider } from './context/JobContext';
import { DashboardProvider } from './context/DashboardContext';
import { MentorProvider } from './context/MentorContext';

const App = () => {
  return (
    <OnboardingProvider>
      <SkillProvider>
        <RoleProvider>
          <RoadmapProvider>
            <JobProvider>
              <DashboardProvider>
                <MentorProvider>
                  <Router>
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/onboarding" element={<Onboarding />} />
                      {/* After onboarding, the user can be navigated here to review their inferred skills. */}
                      <Route path="/skills" element={<SkillExtraction />} />
                      {/* After confirming skills, the user moves into role exploration. */}
                      <Route path="/roles" element={<RoleRecommendation />} />
                      {/* Once a role is chosen, the user can view their learning roadmap. */}
                      <Route path="/roadmap" element={<Roadmap />} />
                      {/* After roadmap, the user can explore job opportunities. */}
                      <Route path="/jobs" element={<JobMatch />} />
                      {/* Dashboard gives a unified overview of the full pipeline. */}
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </Router>
                </MentorProvider>
              </DashboardProvider>
            </JobProvider>
          </RoadmapProvider>
        </RoleProvider>
      </SkillProvider>
    </OnboardingProvider>
  );
};

export default App;
