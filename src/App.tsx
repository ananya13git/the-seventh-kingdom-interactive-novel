import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { StoryProvider } from './context/StoryContext';
import { HomePage } from './pages/Home/HomePage';
import { ProphecyPage } from './pages/Prophecy/ProphecyPage';
import { KingdomsPage } from './pages/Kingdoms/KingdomsPage';
import { ArchivesPage } from './pages/Archives/ArchivesPage';
import { BestiaryPage } from './pages/Bestiary/BestiaryPage';
import { StoryPage } from './pages/Story/StoryPage';
import { SecretsPage } from './pages/Secrets/SecretsPage';
import { AwakeningPage } from './pages/Awakening/AwakeningPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoryProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/prophecy" element={<ProphecyPage />} />
            <Route path="/kingdoms" element={<KingdomsPage />} />
            <Route path="/archives" element={<ArchivesPage />} />
            <Route path="/bestiary" element={<BestiaryPage />} />
            <Route path="/story" element={<StoryPage />} />
            <Route path="/story/:chapterId" element={<StoryPage />} />
            <Route path="/secrets" element={<SecretsPage />} />
            <Route path="/awakening" element={<AwakeningPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </StoryProvider>
    </MotionConfig>
  );
}
