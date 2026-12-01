import React from 'react';
import { Link } from 'react-router-dom';
import { Volume2, VolumeX } from 'lucide-react';
import { Navbar } from '../navigation/Navbar';
import { RoyalEmblem } from '../decorations/RoyalOrnaments';
import { useStory } from '../../context/StoryContext';

export const PageShell: React.FC<{
  children: React.ReactNode;
  hideFooter?: boolean;
}> = ({ children, hideFooter = false }) => {
  const { audioEnabled, toggleAudio, currentChapter, completedChapters } = useStory();

  return (
    <div className="min-h-screen flex flex-col bg-[#171513] text-[#E2D2B5] overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border focus:border-[#D4A857] focus:bg-[#171513] focus:px-4 focus:py-2 focus:font-display focus:text-xs focus:uppercase focus:tracking-[0.14em] focus:text-[#F5EAD6]"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1 focus:outline-none">
        {children}
      </main>

      {!hideFooter && (
        <footer className="border-t border-[#B4935B]/20 bg-[#13110F] py-12 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-md">
              <div className="flex items-center gap-2.5 text-[#E2D2B5]">
                <RoyalEmblem className="w-6 h-6 text-[#B4935B]" />
                <span className="font-display text-sm tracking-[0.16em] uppercase">
                  The Seventh Kingdom
                </span>
              </div>
              <p className="mt-2.5 text-sm italic text-[#E2D2B5]/70">
                Some kingdoms are conquered. Some are forgotten. And some are hidden for a reason.
              </p>
              <p className="mt-2 text-xs text-[#78918B] tabular-nums">
                Novel Completion · {completedChapters.length} of 20 Chapters Completed
              </p>
            </div>

            <nav
              aria-label="Footer Navigation"
              className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-2.5 text-xs font-display uppercase tracking-[0.12em]"
            >
              <Link to="/" className="text-[#E2D2B5]/75 hover:text-[#D4A857] transition-colors">
                Entrance
              </Link>
              <Link
                to="/prophecy"
                className="text-[#E2D2B5]/75 hover:text-[#D4A857] transition-colors"
              >
                Prophecy
              </Link>
              <Link
                to="/kingdoms"
                className="text-[#E2D2B5]/75 hover:text-[#D4A857] transition-colors"
              >
                Kingdoms
              </Link>
              <Link
                to="/archives"
                className="text-[#E2D2B5]/75 hover:text-[#D4A857] transition-colors"
              >
                Royal Archives
              </Link>
              <Link
                to="/bestiary"
                className="text-[#E2D2B5]/75 hover:text-[#D4A857] transition-colors"
              >
                Bestiary
              </Link>
              <Link
                to={`/story/${currentChapter}`}
                className="text-[#E2D2B5]/75 hover:text-[#D4A857] transition-colors"
              >
                Storybook
              </Link>
              <Link
                to="/secrets"
                className="text-[#E2D2B5]/75 hover:text-[#D4A857] transition-colors"
              >
                Forgotten Truth
              </Link>
              <Link
                to="/awakening"
                className="text-[#E2D2B5]/75 hover:text-[#D4A857] transition-colors"
              >
                Final Awakening
              </Link>
            </nav>
          </div>
        </footer>
      )}

      {/* Unobtrusive Ambient Sound Control */}
      <button
        type="button"
        onClick={toggleAudio}
        aria-pressed={audioEnabled}
        aria-label={audioEnabled ? 'Mute ambient soundscape' : 'Play ambient soundscape'}
        title={audioEnabled ? 'Sound On — Click to mute' : 'Sound Off — Click for ambient harp'}
        className="fixed bottom-4 right-4 z-30 flex items-center gap-2 border border-[#B4935B]/50 bg-[#1E1915]/92 px-3.5 py-2.5 text-xs font-display uppercase tracking-[0.12em] text-[#E2D2B5] shadow-lg backdrop-blur-md transition-all duration-200 hover:border-[#D4A857] hover:text-[#D4A857] focus-visible:outline-2 focus-visible:outline-[#D4A857]"
      >
        {audioEnabled ? (
          <>
            <Volume2 className="w-4 h-4 text-[#D4A857]" />
            <span className="hidden sm:inline">Sound On</span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-[#78918B]" />
            <span className="hidden sm:inline">Sound Off</span>
          </>
        )}
      </button>
    </div>
  );
};
