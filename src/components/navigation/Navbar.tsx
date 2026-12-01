import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { RoyalEmblem } from '../decorations/RoyalOrnaments';
import { useStory } from '../../context/StoryContext';

const NAV_LINKS = [
  { to: '/prophecy', label: 'Prophecy' },
  { to: '/kingdoms', label: 'Kingdoms' },
  { to: '/archives', label: 'Archives' },
  { to: '/bestiary', label: 'Bestiary' },
  { to: '/secrets', label: 'Secrets' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currentChapter } = useStory();
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        isHome
          ? 'bg-[#171513]/75 backdrop-blur-md border-b border-[#B4935B]/20'
          : 'bg-[#171513]/95 backdrop-blur-md border-b border-[#B4935B]/25'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 text-[#E2D2B5] hover:text-[#B4935B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B4935B]"
        >
          <RoyalEmblem className="w-6 h-6 text-[#B4935B] shrink-0" />
          <span className="font-display text-sm sm:text-base font-semibold tracking-[0.14em] uppercase">
            The Seventh Kingdom
          </span>
        </Link>

        {/* Zone 2: Five concise single-line text links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm tracking-[0.08em]"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative py-1 font-display text-xs uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B4935B] ${
                  isActive
                    ? 'text-[#D4A857] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-[#D4A857]'
                    : 'text-[#E2D2B5]/80 hover:text-[#E2D2B5]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to={`/story/${currentChapter}`}
            className="hidden sm:inline-flex items-center justify-center border border-[#B4935B]/70 bg-[#30251E] px-4 py-2 font-display text-xs uppercase tracking-[0.14em] text-[#E2D2B5] transition-all duration-200 hover:border-[#D4A857] hover:bg-[#3D2F26] hover:shadow-[0_0_16px_rgba(180,147,91,0.28)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4935B]"
          >
            Read Story
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center border border-[#B4935B]/35 bg-[#231C17] text-[#E2D2B5] hover:border-[#B4935B] transition-colors focus-visible:outline-2 focus-visible:outline-[#B4935B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-[#B4935B]/20 bg-[#171513]"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-7xl flex-col px-4 py-4 space-y-1"
            >
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 font-display text-xs uppercase tracking-[0.15em] text-[#E2D2B5]/85 hover:bg-[#30251E]/60 hover:text-[#D4A857]"
              >
                Entrance
              </Link>
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2.5 font-display text-xs uppercase tracking-[0.15em] ${
                      isActive
                        ? 'bg-[#30251E] text-[#D4A857]'
                        : 'text-[#E2D2B5]/85 hover:bg-[#30251E]/60 hover:text-[#D4A857]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to={`/story/${currentChapter}`}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 font-display text-xs uppercase tracking-[0.15em] text-[#D4A857] hover:bg-[#30251E]/60"
              >
                Storybook (Chapter {currentChapter})
              </Link>
              <Link
                to="/awakening"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 font-display text-xs uppercase tracking-[0.15em] text-[#E2D2B5]/85 hover:bg-[#30251E]/60 hover:text-[#D4A857]"
              >
                The Final Awakening
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
