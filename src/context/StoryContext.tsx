import React, { createContext, useContext, useEffect, useState } from 'react';
import { ambientSoundscape } from '../utils/ambientAudio';

export interface BookmarkItem {
  chapterId: number;
  title: string;
  partRoman: string;
  savedAt: string;
}

interface StoryState {
  currentChapter: number;
  completedChapters: number[];
  highestUnlockedChapter: number;
  bookmarks: BookmarkItem[];
  discoveredClues: string[];
  readerTheme: 'obsidian' | 'parchment';
  freeExploreMode: boolean;
}

interface StoryContextValue extends StoryState {
  audioEnabled: boolean;
  toggleAudio: () => void;
  setCurrentChapter: (chapterId: number) => void;
  completeChapter: (chapterId: number) => void;
  toggleBookmark: (item: Omit<BookmarkItem, 'savedAt'>) => void;
  isBookmarked: (chapterId: number) => boolean;
  discoverClue: (docId: string) => void;
  setReaderTheme: (theme: 'obsidian' | 'parchment') => void;
  toggleFreeExploreMode: () => void;
  isChapterUnlocked: (chapterId: number) => boolean;
  isSecretUnlocked: (requiredChapter: number) => boolean;
  resetProgress: () => void;
}

const STORAGE_KEY = 'seventh_kingdom_progress_v1';

const DEFAULT_STATE: StoryState = {
  currentChapter: 1,
  completedChapters: [],
  highestUnlockedChapter: 1,
  bookmarks: [],
  discoveredClues: [],
  readerTheme: 'obsidian',
  freeExploreMode: false,
};

function clampChapter(val: unknown, fallback = 1): number {
  if (typeof val !== 'number' || !Number.isFinite(val)) return fallback;
  return Math.min(20, Math.max(1, Math.trunc(val)));
}

function sanitizeBookmarks(raw: unknown): BookmarkItem[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<number>();
  const result: BookmarkItem[] = [];
  for (const item of raw) {
    if (
      item &&
      typeof item === 'object' &&
      typeof (item as BookmarkItem).chapterId === 'number' &&
      typeof (item as BookmarkItem).title === 'string' &&
      typeof (item as BookmarkItem).partRoman === 'string'
    ) {
      const id = clampChapter((item as BookmarkItem).chapterId);
      if (!seen.has(id)) {
        seen.add(id);
        result.push({
          chapterId: id,
          title: (item as BookmarkItem).title.slice(0, 120),
          partRoman: (item as BookmarkItem).partRoman.slice(0, 10),
          savedAt:
            typeof (item as BookmarkItem).savedAt === 'string'
              ? (item as BookmarkItem).savedAt.slice(0, 32)
              : '',
        });
      }
    }
  }
  return result;
}

function loadInitialState(): StoryState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StoryState>;
    if (!parsed || typeof parsed !== 'object') return DEFAULT_STATE;

    const completed = Array.isArray(parsed.completedChapters)
      ? Array.from(
          new Set(
            parsed.completedChapters
              .filter((n): n is number => typeof n === 'number' && Number.isFinite(n))
              .map((n) => clampChapter(n)),
          ),
        ).sort((a, b) => a - b)
      : [];

    const maxFromCompleted =
      completed.length > 0 ? Math.min(20, Math.max(...completed) + 1) : 1;

    const highestUnlocked = Math.max(
      maxFromCompleted,
      clampChapter(parsed.highestUnlockedChapter, 1),
    );
    const freeExplore = Boolean(parsed.freeExploreMode);
    const parsedCurrent = clampChapter(parsed.currentChapter, 1);
    const current = freeExplore ? parsedCurrent : Math.min(highestUnlocked, parsedCurrent);

    const clues = Array.isArray(parsed.discoveredClues)
      ? Array.from(
          new Set(
            parsed.discoveredClues.filter((s): s is string => typeof s === 'string' && s.length > 0),
          ),
        )
      : [];

    return {
      currentChapter: current,
      completedChapters: completed,
      highestUnlockedChapter: highestUnlocked,
      bookmarks: sanitizeBookmarks(parsed.bookmarks),
      discoveredClues: clues,
      readerTheme: parsed.readerTheme === 'parchment' ? 'parchment' : 'obsidian',
      freeExploreMode: freeExplore,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const StoryContext = createContext<StoryContextValue | null>(null);

export const StoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StoryState>(loadInitialState);
  const [audioEnabled, setAudioEnabled] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  useEffect(() => {
    return () => {
      ambientSoundscape.stop();
    };
  }, []);

  const toggleAudio = () => {
    setAudioEnabled((prev) => {
      const next = !prev;
      if (next) {
        ambientSoundscape.start();
      } else {
        ambientSoundscape.stop();
      }
      return next;
    });
  };

  const setCurrentChapter = (chapterId: number) => {
    const safeId = clampChapter(chapterId);
    setState((prev) => {
      const canOpen = prev.freeExploreMode || safeId <= prev.highestUnlockedChapter;
      if (!canOpen) return prev;
      return {
        ...prev,
        currentChapter: safeId,
      };
    });
  };

  const completeChapter = (chapterId: number) => {
    const safeId = clampChapter(chapterId);
    setState((prev) => {
      const completed = prev.completedChapters.includes(safeId)
        ? prev.completedChapters
        : [...prev.completedChapters, safeId].sort((a, b) => a - b);
      const nextUnlock = Math.min(20, Math.max(prev.highestUnlockedChapter, safeId + 1));
      return {
        ...prev,
        completedChapters: completed,
        highestUnlockedChapter: nextUnlock,
      };
    });
  };

  const toggleBookmark = (item: Omit<BookmarkItem, 'savedAt'>) => {
    const safeId = clampChapter(item.chapterId);
    setState((prev) => {
      const exists = prev.bookmarks.some((b) => b.chapterId === safeId);
      const nextBookmarks = exists
        ? prev.bookmarks.filter((b) => b.chapterId !== safeId)
        : [
            ...prev.bookmarks,
            {
              ...item,
              chapterId: safeId,
              savedAt: new Date().toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
              }),
            },
          ].sort((a, b) => a.chapterId - b.chapterId);
      return { ...prev, bookmarks: nextBookmarks };
    });
  };

  const isBookmarked = (chapterId: number) =>
    state.bookmarks.some((b) => b.chapterId === chapterId);

  const discoverClue = (docId: string) => {
    setState((prev) => {
      if (prev.discoveredClues.includes(docId)) return prev;
      return { ...prev, discoveredClues: [...prev.discoveredClues, docId] };
    });
  };

  const setReaderTheme = (theme: 'obsidian' | 'parchment') => {
    setState((prev) => ({ ...prev, readerTheme: theme }));
  };

  const toggleFreeExploreMode = () => {
    setState((prev) => ({ ...prev, freeExploreMode: !prev.freeExploreMode }));
  };

  const isChapterUnlocked = (chapterId: number) => {
    if (state.freeExploreMode) return true;
    return chapterId <= state.highestUnlockedChapter;
  };

  const isSecretUnlocked = (requiredChapter: number) => {
    if (state.freeExploreMode) return true;
    return (
      state.highestUnlockedChapter >= requiredChapter ||
      state.completedChapters.includes(requiredChapter)
    );
  };

  const resetProgress = () => {
    setState(DEFAULT_STATE);
  };

  return (
    <StoryContext.Provider
      value={{
        ...state,
        audioEnabled,
        toggleAudio,
        setCurrentChapter,
        completeChapter,
        toggleBookmark,
        isBookmarked,
        discoverClue,
        setReaderTheme,
        toggleFreeExploreMode,
        isChapterUnlocked,
        isSecretUnlocked,
        resetProgress,
      }}
    >
      {children}
    </StoryContext.Provider>
  );
};

export function useStory(): StoryContextValue {
  const ctx = useContext(StoryContext);
  if (!ctx) {
    throw new Error('useStory must be used within StoryProvider');
  }
  return ctx;
}
