import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AuthGate } from './components/AuthGate';
import { HomePage } from './pages/HomePage';
import { LevelPage } from './pages/LevelPage';
import { LessonPage } from './pages/LessonPage';
import { ExercisesPage } from './pages/ExercisesPage';
import { NotFound } from './pages/NotFound';
import { TeacherPage } from './pages/TeacherPage';
import { AccountPage } from './pages/AccountPage';
import { AuthProvider } from './lib/auth';

export function App() {
  return (
    <AuthProvider>
    <Layout>
      <AuthGate>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/clasa/:level" element={<LevelPage />} />
          <Route path="/clasa/:level/:lessonId" element={<LessonPage />} />
          <Route path="/exercitii" element={<ExercisesPage />} />
          <Route path="/profesor" element={<TeacherPage />} />
          <Route path="/cont" element={<AccountPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthGate>
    </Layout>
    </AuthProvider>
  );
}
