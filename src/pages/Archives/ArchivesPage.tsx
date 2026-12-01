import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { KeyRound, Lock, Sparkles, Unlock } from 'lucide-react';
import { PageShell } from '../../components/layout/PageShell';
import { CornerFlourishes, IlluminatedPlate } from '../../components/decorations/RoyalOrnaments';
import { CHARACTERS } from '../../data/characters/charactersData';
import { useStory } from '../../context/StoryContext';
import { usePageMeta } from '../../hooks/usePageMeta';

export const ArchivesPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(CHARACTERS[0].id);
  const { isSecretUnlocked, freeExploreMode, toggleFreeExploreMode } = useStory();

  usePageMeta(
    'Royal Archives — The Seventh Kingdom',
    'Inspect the royal character codex of Princess Aeloria, Prince Kael, Queen Seraphine, King Alaric, Aureth, and the Hollow King.',
  );

  const active = CHARACTERS.find((c) => c.id === selectedId) || CHARACTERS[0];

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#B4935B]/20 pb-6">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.22em] text-[#B4935B]">
              Dramatis Personae · Royal Codex
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl text-[#E2D2B5]">
              The Royal Archives
            </h1>
            <p className="mt-2 text-lg text-[#E2D2B5]/75">
              Select a portrait to examine royal lineages, magical gifts, and secrets bound to story
              progression.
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
                <span>All Secrets Revealed (Free Mode)</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5 text-[#B4935B]" />
                <span>Reveal All Secrets</span>
              </>
            )}
          </button>
        </div>

        {/* Three-Column RPG Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: Character Portrait Selection Grid */}
          <div className="lg:col-span-3" role="listbox" aria-label="Select a character">
            <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-2 gap-2.5">
              {CHARACTERS.map((char) => {
                const isSelected = char.id === active.id;
                const unlockedCount = char.secrets.filter((s) =>
                  isSecretUnlocked(s.unlockChapter),
                ).length;

                return (
                  <button
                    key={char.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(char.id)}
                    className={`group relative flex flex-col overflow-hidden border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#D4A857] ${
                      isSelected
                        ? 'border-[#D4A857] bg-[#2D231C] shadow-[0_0_18px_rgba(212,168,87,0.28)]'
                        : 'border-[#B4935B]/25 bg-[#1B1714] hover:border-[#B4935B]/65'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#14110F]">
                      {char.portraitImage ? (
                        <img
                          src={char.portraitImage}
                          alt={char.name}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center p-2">
                          <IlluminatedPlate
                            character={char}
                            className="h-full w-full border-0 p-1 [&_p]:hidden [&_svg]:w-12 [&_svg]:h-12"
                          />
                        </div>
                      )}
                    </div>
                    <div className="p-2.5">
                      <p className="font-display text-xs text-[#E2D2B5] truncate">{char.name}</p>
                      <p className="mt-0.5 text-[11px] text-[#B4935B]/85 tabular-nums">
                        {unlockedCount}/{char.secrets.length} Secrets
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CENTRE COLUMN: Large Character Illustration */}
          <div className="lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="relative overflow-hidden border border-[#B4935B]/45 bg-[#1A1613] shadow-2xl"
              >
                <CornerFlourishes color={active.accentColor} />
                {active.portraitImage ? (
                  <div className="relative">
                    <img
                      src={active.portraitImage}
                      alt={active.name}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="aspect-[3/4] w-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171513] via-[#171513]/75 to-transparent p-6 pt-16">
                      <p
                        className="font-display text-xs uppercase tracking-[0.18em]"
                        style={{ color: active.accentColor }}
                      >
                        {active.kingdom}
                      </p>
                      <h2 className="mt-1 font-display text-2xl text-[#F5EAD6]">{active.name}</h2>
                    </div>
                  </div>
                ) : (
                  <IlluminatedPlate character={active} className="aspect-[3/4] w-full" />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT COLUMN: Character Information Panel */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.25 }}
                className="relative border border-[#B4935B]/35 bg-[#1E1915] p-6 sm:p-8"
              >
                <CornerFlourishes color={active.accentColor} />

                <p
                  className="font-display text-xs uppercase tracking-[0.18em]"
                  style={{ color: active.accentColor }}
                >
                  {active.title}
                </p>
                <h2 className="mt-1.5 font-display text-2xl sm:text-3xl text-[#F5EAD6]">
                  {active.name}
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#B4935B]">
                  <span>Age: {active.age}</span>
                  <span aria-hidden="true">·</span>
                  <span>Realm: {active.kingdom}</span>
                  <span aria-hidden="true">·</span>
                  <span>{active.personality.join(' / ')}</span>
                </div>

                <p className="mt-4 text-base italic leading-relaxed text-[#E2D2B5]/90">
                  {active.roleSummary}
                </p>

                <div className="mt-6 space-y-5 border-t border-[#B4935B]/20 pt-5 text-base">
                  <div>
                    <h3 className="font-display text-xs uppercase tracking-[0.16em] text-[#B4935B]">
                      Appearance
                    </h3>
                    <p className="mt-1.5 leading-relaxed text-[#E2D2B5]/80">{active.appearance}</p>
                  </div>

                  <div>
                    <h3 className="flex items-center gap-1.5 font-display text-xs uppercase tracking-[0.16em] text-[#B4935B]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Magical Abilities &amp; Gifts</span>
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-[#E2D2B5]/85">
                      {active.abilities.map((ab) => (
                        <li key={ab} className="leading-relaxed">
                          — {ab}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-display text-xs uppercase tracking-[0.16em] text-[#B4935B]">
                      Key Relationships
                    </h3>
                    <dl className="mt-2 space-y-2 text-sm">
                      {active.relationships.map((rel) => (
                        <div key={rel.name} className="flex flex-col sm:flex-row sm:gap-2">
                          <dt className="font-semibold text-[#F2E7D2] shrink-0">{rel.name}:</dt>
                          <dd className="text-[#E2D2B5]/75">{rel.relation}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div>
                    <h3 className="font-display text-xs uppercase tracking-[0.16em] text-[#B4935B]">
                      Backstory
                    </h3>
                    <p className="mt-1.5 leading-relaxed text-[#E2D2B5]/80">{active.backstory}</p>
                  </div>

                  {/* Unlockable Secrets */}
                  <div className="border-t border-[#B4935B]/20 pt-5">
                    <h3 className="flex items-center gap-2 font-display text-xs uppercase tracking-[0.16em] text-[#D4A857]">
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>Sealed Royal Secrets</span>
                    </h3>
                    <div className="mt-3 space-y-3">
                      {active.secrets.map((sec) => {
                        const unlocked = isSecretUnlocked(sec.unlockChapter);
                        return (
                          <div
                            key={sec.title}
                            className={`border p-3.5 ${
                              unlocked
                                ? 'border-[#B4935B]/45 bg-[#161310]'
                                : 'border-[#B4935B]/15 bg-[#141210]/70'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-xs uppercase tracking-[0.12em] text-[#E2D2B5]">
                                {sec.title}
                              </span>
                              <span className="text-[11px] text-[#B4935B] tabular-nums">
                                Chapter {sec.unlockChapter}
                              </span>
                            </div>
                            {unlocked ? (
                              <p className="mt-1.5 text-sm leading-relaxed text-[#E2D2B5]/85">
                                {sec.text}
                              </p>
                            ) : (
                              <p className="mt-1.5 flex items-center justify-between gap-2 text-xs italic text-[#78918B]">
                                <span>
                                  Locked until Chapter {sec.unlockChapter} is reached in the novel.
                                </span>
                                <Link
                                  to={`/story/${sec.unlockChapter}`}
                                  className="text-[#B4935B] hover:text-[#D4A857] underline shrink-0"
                                >
                                  Read
                                </Link>
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </PageShell>
  );
};
