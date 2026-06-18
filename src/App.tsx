import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import ToastContainer from './components/Toast'
import WelcomePage from './pages/WelcomePage'
import OnboardingPage from './pages/OnboardingPage'
import PlanGeneratePage from './pages/PlanGeneratePage'
import HomePage from './pages/HomePage'
import WorkoutSessionPage from './pages/WorkoutSessionPage'
import WorkoutCompletePage from './pages/WorkoutCompletePage'
import ExerciseLibraryPage from './pages/ExerciseLibraryPage'
import ExerciseDetailPage from './pages/ExerciseDetailPage'
import PlanPage from './pages/PlanPage'
import ProfilePage from './pages/ProfilePage'

export default function App() {
  return (
    <HashRouter>
      <ToastContainer />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/plan/generate" element={<PlanGeneratePage />} />
          <Route path="/workout/:planId" element={<WorkoutSessionPage />} />
          <Route path="/workout/:planId/complete" element={<WorkoutCompletePage />} />
          <Route path="/exercises" element={<ExerciseLibraryPage />} />
          <Route path="/exercises/:id" element={<ExerciseDetailPage />} />
          <Route path="/plan" element={<PlanPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
