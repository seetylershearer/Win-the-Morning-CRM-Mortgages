import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Auth } from './components/Auth';
import { Dashboard } from './pages/Dashboard';
import { HabitTracker } from './pages/HabitTracker';
import { WeeklyPlanner } from './pages/WeeklyPlanner';
import { Leads } from './pages/Leads';
import { LeadPage } from './pages/LeadPage';
import { Pipeline } from './pages/Pipeline';
import { ReferralPartners } from './pages/ReferralPartners';
import { ReferralPartnerPage } from './pages/ReferralPartnerPage';
import { Automations } from './pages/Automations';
import { Profile } from './pages/Profile';
import { useAuth } from './hooks/useAuth';
import { PointsProvider } from './contexts/PointsContext';
import { TaskScheduler } from './components/automations/TaskScheduler';

export function App() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  if (!session) {
    return <Auth />;
  }

  return (
    <PointsProvider>
      <Layout>
        <TaskScheduler />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/habit-tracker" element={<HabitTracker />} />
          <Route path="/weekly-planner" element={<WeeklyPlanner />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/leads/:id" element={<LeadPage />} />
          <Route path="/pipeline" element={<Pipeline />} />
          <Route path="/referral-partners" element={<ReferralPartners />} />
          <Route path="/referral-partners/:id" element={<ReferralPartnerPage />} />
          <Route path="/automations" element={<Automations />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </PointsProvider>
  );
}