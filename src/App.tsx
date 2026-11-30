import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from './store/useAppStore';
import { MainLayout } from './components/layout/MainLayout';
import type { MainRoute } from './components/layout/LeftSidebar';
import { LessonPage } from './pages/LessonPage';
import { LeavesModal } from './components/modals/LeavesModal';
import OnboardingScreen from './components/OnboardingScreen';
import SplashScreen from './components/SplashScreen';
import { TrailsTab } from './screens/TrailsTab';
import { GatekeeperTab } from './screens/GatekeeperTab';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { QuestsPage } from './pages/QuestsPage';
import { ProfileTab } from './screens/ProfileTab';
import type { CurriculumLesson } from './data/curriculum';

interface ActiveLessonState {
  lesson: CurriculumLesson;
  unlockLessonIdsOnPass?: string[];
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeRoute, setActiveRoute] = useState<MainRoute>('learn');
  const [activeLessonState, setActiveLessonState] = useState<ActiveLessonState | null>(null);
  const { hasOnboarded } = useAppStore();

  if (showSplash) {
    return (
      <AnimatePresence mode="wait">
        <SplashScreen key="splash" onFinish={() => setShowSplash(false)} />
      </AnimatePresence>
    );
  }

  if (!hasOnboarded) {
    return <OnboardingScreen />;
  }

  /* Full-focus Lesson route renders OUTSIDE MainLayout (no sidebars or bottom bar) */
  if (activeLessonState) {
    return (
      <LessonPage
        lesson={activeLessonState.lesson}
        unlockLessonIdsOnPass={activeLessonState.unlockLessonIdsOnPass}
        onExit={() => setActiveLessonState(null)}
      />
    );
  }

  const handleSelectLesson = (lesson: CurriculumLesson, unlockIds?: string[]) => {
    setActiveLessonState({ lesson, unlockLessonIdsOnPass: unlockIds });
  };

  const renderPage = () => {
    switch (activeRoute) {
      case 'learn':
        return <TrailsTab onSelectLesson={handleSelectLesson} onNavigate={setActiveRoute} />;
      case 'leaderboard':
        return <LeaderboardPage />;
      case 'quests':
        return <QuestsPage onNavigate={setActiveRoute} />;
      case 'profile':
        return <ProfileTab />;
      case 'gatekeeper':
        return <GatekeeperTab />;
      default:
        return <TrailsTab onSelectLesson={handleSelectLesson} onNavigate={setActiveRoute} />;
    }
  };

  return (
    <>
      <MainLayout activeRoute={activeRoute} onNavigate={setActiveRoute}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoute}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="min-h-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </MainLayout>
      <LeavesModal />
    </>
  );
}
