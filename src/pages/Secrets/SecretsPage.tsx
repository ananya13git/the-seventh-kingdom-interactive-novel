import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Eye, Flame, Lock, Sparkles, Unlock } from 'lucide-react';
import { PageShell } from '../../components/layout/PageShell';
import { CornerFlourishes, WaxSeal } from '../../components/decorations/RoyalOrnaments';
import { SECRET_DOCUMENTS } from '../../data/lore/loreData';
import { useStory } from '../../context/StoryContext';
import { usePageMeta } from '../../hooks/usePageMeta';

export const SecretsPage: React.FC = () => {
  const {
    isSecretUnlocked,
    discoveredClues,
    discoverClue,
    freeExploreMode,
    toggleFreeExploreMode,
  } = useStory();
  const [selectedId, setSelectedId] = useState<string>(SECRET_DOCUMENTS[0].id);

  usePageMeta(
    'The Forgotten Truth — The Seventh Kingdom',
    'Unseal Queen Seraphine’s letters, royal genealogies, dragon inscriptions, and secret clues as the story unfolds.',
  );

  const activeDoc =
    SECRET_DOCUMENTS.find((d) => d.id === selectedId) || SECRET_DOCUMENTS[0];
  const unlocked = isSecretUnlocked(activeDoc.unlockChapter);
  const clueFound = discoveredClues.includes(activeDoc.id);

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#B4935B]/20 pb-6">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.22em] text-[#B4935B]">
              Restricted Royal Vault · Seven Recovered Folios
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl text-[#E2D2B5]">
              The Forgotten Truth
            </h1>
            <p className="mt-2 max-w-2xl text-lg text-[#E2D2B5]/75">
              Private letters, dragon rubbings, and forbidden records unsealed as you progress
              through the story. Hold unlocked parchments to candlelight to reveal hidden clues.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleFreeExploreMode}
            className="inline-flex items-center gap-2 border border-[#B4935B]/45 bg-[#231D18] px-4 py-2 font-display text-xs uppercase tracking-[0.14em] text-[#E2D2B5] hover:border-[#D4A857] self-start md:self-auto whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D4A857]"
          >
            {freeExploreMode ? (
              <>
                <Unlock className="w-3.5 h-3.5 text-[#D4A857]" />
                <span>All Folios Unsealed</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5 text-[#B4935B]" />
                <span>Unseal All Folios</span>
              </>
            )}
          </button>
        </div>

        {/* Two-Column Folio Selector + Parchment Viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Document List */}
          <div className="lg:col-span-4 space-y-2.5" role="listbox" aria-label="Secret manuscripts">
            {SECRET_DOCUMENTS.map((doc) => {
              const docUnlocked = isSecretUnlocked(doc.unlockChapter);
              const isSelected = doc.id === activeDoc.id;
              const hasClue = discoveredClues.includes(doc.id);

              return (
                <button
                  key={doc.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(doc.id)}
                  className={`flex w-full items-start justify-between gap-3 border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-[#D4A857] ${
                    isSelected
                      ? 'border-[#D4A857] bg-[#2C221B] shadow-[0_0_18px_rgba(180,147,91,0.2)]'
                      : 'border-[#B4935B]/25 bg-[#1B1714] hover:border-[#B4935B]/60'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-display text-[11px] uppercase tracking-[0.14em] text-[#B4935B]">
                      {doc.category}
                    </p>
                    <p className="mt-1 font-display text-sm text-[#F5EAD6] truncate">
                      {docUnlocked ? doc.title : 'Wax-Sealed Manuscript'}
                    </p>
                    <p className="mt-1 text-xs text-[#78918B]">
                      {docUnlocked
                        ? hasClue
                          ? 'Hidden clue uncovered'
                          : 'Unsealed · Inspect parchment'
                        : `Unlocks at Chapter ${doc.unlockChapter}`}
                    </p>
                  </div>
                  <div className="shrink-0 pt-1">
                    {docUnlocked ? (
                      <Sparkles
                        className={`w-4 h-4 ${hasClue ? 'text-[#D4A857]' : 'text-[#B4935B]/60'}`}
                      />
                    ) : (
                      <Lock className="w-4 h-4 text-[#78918B]" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Parchment Manuscript Viewer */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDoc.id + (unlocked ? '-open' : '-locked')}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {!unlocked ? (
                  <div className="relative border border-[#B4935B]/35 bg-[#1B1714] p-10 sm:p-16 text-center">
                    <CornerFlourishes color="#B4935B" />
                    <div className="mx-auto flex justify-center">
                      <WaxSeal color={activeDoc.sealColor} initial={activeDoc.sealInitial} className="w-16 h-16" />
                    </div>
                    <p className="mt-5 font-display text-xs uppercase tracking-[0.2em] text-[#B4935B]">
                      {activeDoc.category} · Wax-Sealed Folio
                    </p>
                    <h2 className="mt-2 font-display text-2xl text-[#E2D2B5]">Sealed Manuscript</h2>
                    <p className="mx-auto mt-3 max-w-md text-base text-[#E2D2B5]/75">
                      This royal document remains sealed until Chapter {activeDoc.unlockChapter} of
                      the Storybook is reached.
                    </p>
                    <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
                      <Link
                        to={`/story/${activeDoc.unlockChapter}`}
                        className="border border-[#D4A857] bg-[#30251E] px-6 py-2.5 font-display text-xs uppercase tracking-[0.14em] text-[#F5EAD6]"
                      >
                        Read Chapter {activeDoc.unlockChapter}
                      </Link>
                      <button
                        type="button"
                        onClick={toggleFreeExploreMode}
                        className="border border-[#B4935B]/40 px-6 py-2.5 font-display text-xs uppercase tracking-[0.14em] text-[#D4A857]"
                      >
                        Break All Wax Seals
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="parchment-surface relative border border-[#B4935B] p-6 sm:p-12 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                    <CornerFlourishes color="#563A43" />

                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#30251E]/20 pb-6">
                      <div>
                        <p className="font-display text-xs uppercase tracking-[0.18em] text-[#563A43]">
                          {activeDoc.category} · {activeDoc.era}
                        </p>
                        <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#231B15]">
                          {activeDoc.title}
                        </h2>
                        <p className="mt-1 text-sm italic text-[#4B3A2E]">
                          Author: {activeDoc.author}
                        </p>
                      </div>
                      <WaxSeal
                        color={activeDoc.sealColor}
                        initial={activeDoc.sealInitial}
                        className="w-14 h-14 shrink-0"
                      />
                    </div>

                    <p className="mt-5 text-sm italic text-[#563A43]/90">{activeDoc.preamble}</p>

                    <div className="mt-6 space-y-4 font-serif text-lg sm:text-xl italic leading-relaxed text-[#241C16]">
                      {activeDoc.body.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>

                    <p className="mt-7 text-right font-display text-sm tracking-[0.08em] text-[#563A43]">
                      — {activeDoc.signature}
                    </p>

                    {/* Hidden Clue Interaction */}
                    <div className="mt-8 border-t border-[#30251E]/20 pt-6">
                      {!clueFound ? (
                        <button
                          type="button"
                          onClick={() => discoverClue(activeDoc.id)}
                          className="inline-flex items-center gap-2.5 border border-[#563A43] bg-[#563A43] px-5 py-2.5 font-display text-xs uppercase tracking-[0.14em] text-[#F5EAD6] transition-colors hover:bg-[#6A4752] focus-visible:outline-2 focus-visible:outline-[#563A43]"
                        >
                          <Flame className="w-4 h-4 text-[#E6C98F]" />
                          <span>Hold Parchment to Candlelight (Reveal Hidden Clue)</span>
                        </button>
                      ) : (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="border border-[#B4935B] bg-[#1A1512] p-5 text-[#E2D2B5]"
                        >
                          <p className="flex items-center gap-2 font-display text-xs uppercase tracking-[0.16em] text-[#D4A857]">
                            <Eye className="w-4 h-4" />
                            <span>{activeDoc.hiddenClueTitle}</span>
                          </p>
                          <p className="mt-2 font-serif text-base sm:text-lg italic text-[#F5EAD6]">
                            {activeDoc.hiddenClueText}
                          </p>
                        </motion.div>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </PageShell>
  );
};
