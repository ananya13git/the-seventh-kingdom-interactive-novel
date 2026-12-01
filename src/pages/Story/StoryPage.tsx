import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bookmark,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Home,
  List,
  Lock,
  Moon,
  Sparkles,
  Sun,
  Unlock,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PageShell } from '../../components/layout/PageShell';
import { CornerFlourishes } from '../../components/decorations/RoyalOrnaments';
import { ALL_CHAPTERS, PARTS_META } from '../../data/chapters';
import { useStory } from '../../context/StoryContext';
import { usePageMeta } from '../../hooks/usePageMeta';

export const StoryPage: React.FC = () => {
  const { chapterId } = useParams<{ chapterId?: string }>();
  const navigate = useNavigate();
  const {
    currentChapter,
    completedChapters,
    bookmarks,
    readerTheme,
    audioEnabled,
    freeExploreMode,
    setCurrentChapter,
    completeChapter,
    toggleBookmark,
    isBookmarked,
    setReaderTheme,
    toggleAudio,
    toggleFreeExploreMode,
    isChapterUnlocked,
  } = useStory();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrollReadPct, setScrollReadPct] = useState(0);
  const articleRef = useRef<HTMLElement | null>(null);
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);

  const requestedId = chapterId ? parseInt(chapterId, 10) : currentChapter;
  const safeId = Number.isFinite(requestedId)
    ? Math.min(20, Math.max(1, requestedId))
    : 1;

  const chapter = ALL_CHAPTERS.find((c) => c.id === safeId) || ALL_CHAPTERS[0];
  const unlocked = isChapterUnlocked(chapter.id);
  const bookmarked = isBookmarked(chapter.id);
  const isCompleted = completedChapters.includes(chapter.id);

  usePageMeta(
    unlocked
      ? `Chapter ${chapter.id}: ${chapter.title} — The Storybook`
      : `The Storybook — The Seventh Kingdom`,
    'Read the complete twenty-chapter fantasy novel The Seventh Kingdom across five immersive parts.',
  );

  useEffect(() => {
    if (unlocked) {
      setCurrentChapter(chapter.id);
    }
    setScrollReadPct(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [chapter.id, unlocked]);

  // Honest in-chapter scroll progress
  useEffect(() => {
    if (!unlocked) return;
    const updateScroll = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight * 0.65);
      const passed = Math.max(0, -rect.top + window.innerHeight * 0.15);
      setScrollReadPct(Math.min(100, Math.round((passed / total) * 100)));
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, [chapter.id, unlocked]);

  // Escape-to-close on chapter drawer with focus restoration
  useEffect(() => {
    if (!drawerOpen) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    drawerCloseRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      prevFocused?.focus();
    };
  }, [drawerOpen]);

  const handleNextChapter = () => {
    completeChapter(chapter.id);
    if (chapter.id < 20) {
      navigate(`/story/${chapter.id + 1}`);
    } else {
      navigate('/awakening');
    }
  };

  const handlePrevChapter = () => {
    if (chapter.id > 1) {
      navigate(`/story/${chapter.id - 1}`);
    }
  };

  const isParchment = readerTheme === 'parchment';

  return (
    <PageShell>
      {/* Compact Reader Toolbar */}
      <div className="sticky top-16 z-30 border-b border-[#B4935B]/25 bg-[#171513]/95 backdrop-blur-md">
        {/* In-chapter scroll progress hairline */}
        <div
          className="h-0.5 w-full bg-[#2A221B]"
          role="progressbar"
          aria-label="Current chapter reading progress"
          aria-valuenow={scrollReadPct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full bg-[#B4935B] transition-all duration-150"
            style={{ width: `${scrollReadPct}%` }}
          />
        </div>

        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              className="inline-flex items-center gap-2 border border-[#B4935B]/40 bg-[#231D18] px-3 py-1.5 font-display text-xs uppercase tracking-[0.12em] text-[#E2D2B5] hover:border-[#D4A857] shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4A857]"
            >
              <List className="w-3.5 h-3.5 text-[#B4935B]" />
              <span>Chapters</span>
            </button>

            <span className="hidden sm:inline truncate text-xs font-display uppercase tracking-[0.14em] text-[#B4935B] tabular-nums">
              {unlocked
                ? `Part ${chapter.partRoman} · Ch. ${chapter.id} of 20 · ${completedChapters.length}/20 Completed`
                : `Chapter ${chapter.id} · Sealed`}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {unlocked && (
              <button
                type="button"
                onClick={() =>
                  toggleBookmark({
                    chapterId: chapter.id,
                    title: chapter.title,
                    partRoman: chapter.partRoman,
                  })
                }
                aria-pressed={bookmarked}
                aria-label={bookmarked ? 'Remove chapter bookmark' : 'Bookmark this chapter'}
                className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-xs font-display uppercase tracking-[0.1em] transition-colors focus-visible:outline-2 focus-visible:outline-[#D4A857] ${
                  bookmarked
                    ? 'border-[#D4A857] bg-[#30251E] text-[#D4A857]'
                    : 'border-[#B4935B]/30 bg-[#1D1814] text-[#E2D2B5]/80 hover:border-[#B4935B]'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-current' : ''}`} />
                <span className="hidden md:inline">{bookmarked ? 'Saved' : 'Bookmark'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setReaderTheme(isParchment ? 'obsidian' : 'parchment')}
              aria-label={isParchment ? 'Switch to Obsidian reader theme' : 'Switch to Parchment reader theme'}
              className="inline-flex items-center gap-1.5 border border-[#B4935B]/30 bg-[#1D1814] px-2.5 py-1.5 text-xs font-display uppercase tracking-[0.1em] text-[#E2D2B5]/85 hover:border-[#B4935B] focus-visible:outline-2 focus-visible:outline-[#D4A857]"
            >
              {isParchment ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              <span className="hidden md:inline">{isParchment ? 'Obsidian' : 'Parchment'}</span>
            </button>

            <button
              type="button"
              onClick={toggleAudio}
              aria-pressed={audioEnabled}
              aria-label={audioEnabled ? 'Mute ambient sound' : 'Play ambient sound'}
              className="inline-flex items-center gap-1.5 border border-[#B4935B]/30 bg-[#1D1814] px-2.5 py-1.5 text-xs font-display uppercase tracking-[0.1em] text-[#E2D2B5]/85 hover:border-[#B4935B] focus-visible:outline-2 focus-visible:outline-[#D4A857]"
            >
              {audioEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#D4A857]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Novel Reading Surface */}
      <div
        className={`transition-colors duration-300 ${
          isParchment ? 'bg-[#D6C3A1] text-[#241C16]' : 'bg-[#171513] text-[#E2D2B5]'
        }`}
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-8 py-12 sm:py-16">
          {!unlocked ? (
            <div className="relative border border-[#B4935B]/45 bg-[#1E1915] p-8 sm:p-12 text-center text-[#E2D2B5]">
              <CornerFlourishes color="#B4935B" />
              <Lock className="mx-auto h-10 w-10 text-[#B4935B]" />
              <h1 className="mt-4 font-display text-2xl sm:text-3xl">
                Chapter {chapter.id} Is Sealed
              </h1>
              <p className="mt-3 text-base text-[#E2D2B5]/80">
                Continue from your current chapter to unlock this chapter naturally, or switch on
                Free Read Mode to open all twenty chapters immediately.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to={`/story/${currentChapter}`}
                  className="border border-[#D4A857] bg-[#30251E] px-6 py-2.5 font-display text-xs uppercase tracking-[0.14em] text-[#F5EAD6]"
                >
                  Return to Chapter {currentChapter}
                </Link>
                <button
                  type="button"
                  onClick={toggleFreeExploreMode}
                  className="border border-[#B4935B]/45 px-6 py-2.5 font-display text-xs uppercase tracking-[0.14em] text-[#D4A857] hover:border-[#D4A857]"
                >
                  Enable Free Read All Chapters
                </button>
              </div>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.article
                ref={articleRef}
                key={chapter.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className={
                  isParchment
                    ? 'parchment-surface relative border border-[#8E7041]/55 px-6 py-10 sm:px-14 sm:py-14 shadow-2xl'
                    : 'relative'
                }
              >
                {isParchment && <CornerFlourishes color="#563A43" />}

                {/* Chapter Header */}
                <header className="text-center border-b border-[#B4935B]/25 pb-8">
                  <p
                    className={`font-display text-xs uppercase tracking-[0.22em] ${
                      isParchment ? 'text-[#563A43]' : 'text-[#B4935B]'
                    }`}
                  >
                    Part {chapter.partRoman} · {chapter.partTitle}
                  </p>
                  <h1
                    className={`mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold ${
                      isParchment ? 'text-[#1F1711]' : 'text-[#F5EAD6]'
                    }`}
                  >
                    {chapter.id}. {chapter.title}
                  </h1>
                  <div
                    className={`mt-3 flex flex-wrap items-center justify-center gap-2 text-xs ${
                      isParchment ? 'text-[#563A43]/85' : 'text-[#78918B]'
                    }`}
                  >
                    <span>{chapter.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{chapter.readMinutes} min read</span>
                    <span aria-hidden="true">·</span>
                    <span className={isCompleted ? (isParchment ? 'text-[#563A43] font-semibold' : 'text-[#D4A857]') : ''}>
                      {isCompleted ? 'Completed' : 'In Progress'}
                    </span>
                  </div>
                  <p
                    className={`mx-auto mt-6 max-w-xl text-base sm:text-lg italic ${
                      isParchment ? 'text-[#3C2E24]' : 'text-[#E2D2B5]/75'
                    }`}
                  >
                    “{chapter.epigraph}”
                  </p>
                </header>

                {/* Scenes */}
                <div className="mt-10 space-y-10">
                  {chapter.scenes.map((scene, sceneIdx) => (
                    <section key={scene.id} className="space-y-6">
                      {scene.illustration && (
                        <figure
                          className={`my-8 border p-2 ${
                            isParchment
                              ? 'border-[#30251E]/30 bg-[#1B1714]'
                              : 'border-[#B4935B]/30 bg-[#12100E]'
                          }`}
                        >
                          <img
                            src={scene.illustration.src}
                            alt={scene.illustration.alt}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="aspect-[16/9] w-full object-cover object-[50%_22%]"
                          />
                          <figcaption className="px-3 py-2 text-center text-sm italic text-[#E2D2B5]/80">
                            {scene.illustration.caption}
                          </figcaption>
                        </figure>
                      )}

                      <div
                        className={`space-y-5 font-serif text-lg sm:text-[21px] leading-[1.85] ${
                          isParchment ? 'text-[#241C16]' : 'text-[#E2D2B5]/92'
                        }`}
                      >
                        {scene.paragraphs.map((p, pIdx) => (
                          <p
                            key={pIdx}
                            className={
                              sceneIdx === 0 && pIdx === 0
                                ? isParchment
                                  ? 'story-drop-cap-parchment'
                                  : 'story-drop-cap'
                                : ''
                            }
                          >
                            {p}
                          </p>
                        ))}
                      </div>

                      {scene.quote && (
                        <blockquote
                          className={`my-8 border-y py-5 px-4 text-center font-serif text-xl sm:text-2xl italic ${
                            isParchment
                              ? 'border-[#563A43]/30 text-[#563A43]'
                              : 'border-[#B4935B]/30 text-[#D4A857]'
                          }`}
                        >
                          “{scene.quote}”
                        </blockquote>
                      )}

                      {sceneIdx < chapter.scenes.length - 1 && (
                        <div className="flex justify-center py-2 text-[#B4935B]/60" aria-hidden="true">
                          <span className="font-display text-sm tracking-[0.4em]">✦ ✦ ✦</span>
                        </div>
                      )}
                    </section>
                  ))}
                </div>

                {/* Unlocked Archive Notice */}
                {chapter.unlocksDocumentId && (
                  <div
                    className={`mt-10 border p-4 text-center text-sm ${
                      isParchment
                        ? 'border-[#563A43]/40 bg-[#563A43]/10 text-[#241C16]'
                        : 'border-[#B4935B]/35 bg-[#1F1A16] text-[#E2D2B5]'
                    }`}
                  >
                    <p className="font-display text-xs uppercase tracking-[0.14em] text-[#B4935B]">
                      Archive Seal Unlocks
                    </p>
                    <p className="mt-1">
                      This chapter unseals a corresponding royal manuscript in{' '}
                      <Link to="/secrets" className="underline text-[#D4A857] hover:text-[#F5EAD6]">
                        The Forgotten Truth
                      </Link>
                      .
                    </p>
                  </div>
                )}

                {/* Chapter Navigation Footer */}
                <footer className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#B4935B]/25 pt-8">
                  <button
                    type="button"
                    onClick={handlePrevChapter}
                    disabled={chapter.id === 1}
                    className={`inline-flex items-center gap-2 border px-5 py-3 font-display text-xs uppercase tracking-[0.14em] transition-colors disabled:opacity-35 disabled:cursor-not-allowed ${
                      isParchment
                        ? 'border-[#30251E]/40 text-[#241C16] hover:bg-[#30251E]/10'
                        : 'border-[#B4935B]/40 text-[#E2D2B5] hover:border-[#D4A857]'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous Chapter</span>
                  </button>

                  <div className="flex items-center gap-4">
                    {!isCompleted && (
                      <button
                        type="button"
                        onClick={() => completeChapter(chapter.id)}
                        className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs font-display uppercase tracking-[0.1em] ${
                          isParchment
                            ? 'border-[#563A43]/50 text-[#563A43] hover:bg-[#563A43]/10'
                            : 'border-[#B4935B]/35 text-[#B4935B] hover:border-[#D4A857]'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Mark Read</span>
                      </button>
                    )}

                    <Link
                      to="/"
                      className={`inline-flex items-center gap-1.5 text-xs font-display uppercase tracking-[0.12em] ${
                        isParchment
                          ? 'text-[#563A43] hover:text-[#241C16]'
                          : 'text-[#78918B] hover:text-[#E2D2B5]'
                      }`}
                    >
                      <Home className="w-3.5 h-3.5" />
                      <span>Return Home</span>
                    </Link>
                  </div>

                  <button
                    type="button"
                    onClick={handleNextChapter}
                    className="inline-flex items-center gap-2 border border-[#D4A857] bg-[#30251E] px-6 py-3 font-display text-xs uppercase tracking-[0.14em] text-[#F5EAD6] shadow-[0_0_20px_rgba(180,147,91,0.22)] transition-all hover:bg-[#3F3128]"
                  >
                    <span>
                      {chapter.id < 20
                        ? `Complete & Continue to Ch. ${chapter.id + 1}`
                        : 'Enter The Final Awakening'}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#D4A857]" />
                  </button>
                </footer>
              </motion.article>
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Chapter Index & Bookmarks Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-[#0C0A09]/80 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        >
          <motion.aside
            initial={{ x: -24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  e.stopPropagation();
                  setDrawerOpen(false);
                }
              }}
              role="dialog"
              aria-modal="true"
              aria-label="Chapter Index and Bookmarks"
              className="flex h-full w-full max-w-md flex-col border-r border-[#B4935B]/40 bg-[#171513] text-[#E2D2B5]"
            >
              <div className="flex items-center justify-between border-b border-[#B4935B]/25 px-5 py-4">
                <div>
                  <p className="font-display text-xs uppercase tracking-[0.18em] text-[#B4935B] tabular-nums">
                    Table of Contents · {completedChapters.length}/20 Read
                  </p>
                  <h2 className="font-display text-lg text-[#F5EAD6]">Five Parts · Twenty Chapters</h2>
                </div>
                <button
                  ref={drawerCloseRef}
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close chapter drawer"
                  className="flex h-10 w-10 items-center justify-center border border-[#B4935B]/35 text-[#E2D2B5] hover:border-[#D4A857] focus-visible:outline-2 focus-visible:outline-[#D4A857]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Free Explore Toggle */}
              <div className="flex items-center justify-between border-b border-[#B4935B]/15 bg-[#1D1916] px-5 py-3">
                <span className="text-xs text-[#E2D2B5]/80">
                  {freeExploreMode ? 'All chapters open freely' : 'Sequential chapter progression'}
                </span>
                <button
                  type="button"
                  onClick={toggleFreeExploreMode}
                  className="inline-flex items-center gap-1.5 border border-[#B4935B]/40 px-2.5 py-1 font-display text-[11px] uppercase tracking-[0.1em] text-[#D4A857]"
                >
                  {freeExploreMode ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                  <span>{freeExploreMode ? 'Free Mode On' : 'Unlock All'}</span>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
                {/* Bookmarks Section */}
                {bookmarks.length > 0 && (
                  <div>
                    <h3 className="font-display text-xs uppercase tracking-[0.16em] text-[#D4A857]">
                      Saved Bookmarks
                    </h3>
                    <div className="mt-2 space-y-1.5">
                      {bookmarks.map((bm) => (
                        <button
                          key={bm.chapterId}
                          type="button"
                          onClick={() => {
                            setDrawerOpen(false);
                            navigate(`/story/${bm.chapterId}`);
                          }}
                          className="flex w-full items-center justify-between border border-[#B4935B]/30 bg-[#231C17] px-3 py-2 text-left text-sm hover:border-[#D4A857]"
                        >
                          <span className="truncate">
                            Part {bm.partRoman} · Ch. {bm.chapterId}: {bm.title}
                          </span>
                          <span className="text-[11px] text-[#78918B] shrink-0 ml-2">
                            {bm.savedAt}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Parts & Chapters */}
                {PARTS_META.map((part) => (
                  <div key={part.partNumber}>
                    <p className="font-display text-xs uppercase tracking-[0.16em] text-[#B4935B]">
                      Part {part.partRoman} · {part.title}
                    </p>
                    <div className="mt-2 space-y-1">
                      {part.chapters.map((ch) => {
                        const isOpen = isChapterUnlocked(ch.id);
                        const isCurrent = ch.id === chapter.id;
                        const done = completedChapters.includes(ch.id);
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => {
                              setDrawerOpen(false);
                              navigate(`/story/${ch.id}`);
                            }}
                            className={`flex w-full items-center justify-between border px-3 py-2 text-left text-sm transition-colors ${
                              isCurrent
                                ? 'border-[#D4A857] bg-[#30251E] text-[#F5EAD6]'
                                : isOpen
                                  ? 'border-[#B4935B]/20 bg-[#1B1714] text-[#E2D2B5]/85 hover:border-[#B4935B]/55'
                                  : 'border-[#B4935B]/10 bg-[#151311] text-[#E2D2B5]/45'
                            }`}
                          >
                            <span className="flex items-center gap-2 truncate">
                              <BookOpen className="w-3.5 h-3.5 shrink-0 opacity-70" />
                              <span className="truncate">
                                {ch.id}. {isOpen ? ch.title : 'Sealed Chapter'}
                              </span>
                            </span>
                            <span className="shrink-0 ml-2">
                              {done ? (
                                <Check className="w-3.5 h-3.5 text-[#D4A857]" aria-label="Completed" />
                              ) : !isOpen ? (
                                <Lock className="w-3.5 h-3.5 text-[#78918B]" aria-label="Locked" />
                              ) : null}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {/* Epilogue link */}
                <div className="border-t border-[#B4935B]/20 pt-4">
                  <Link
                    to="/awakening"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-center gap-2 border border-[#B4935B]/45 bg-[#263B40]/35 px-4 py-2.5 font-display text-xs uppercase tracking-[0.14em] text-[#E2D2B5] hover:border-[#D4A857]"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#D4A857]" />
                    <span>The Final Awakening (Epilogue)</span>
                  </Link>
                </div>
              </div>
            </motion.aside>
        </div>
      )}
    </PageShell>
  );
};
