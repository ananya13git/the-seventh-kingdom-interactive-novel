import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Eye, EyeOff, Lock, MapPin, Shield, Sparkles } from 'lucide-react';
import { PageShell } from '../../components/layout/PageShell';
import { InteractiveRealmMap } from '../../components/kingdoms/InteractiveRealmMap';
import { CornerFlourishes, KingdomCrest } from '../../components/decorations/RoyalOrnaments';
import { KINGDOMS } from '../../data/kingdoms/kingdomsData';
import { KingdomId } from '../../types/story';
import { useStory } from '../../context/StoryContext';
import { usePageMeta } from '../../hooks/usePageMeta';

export const KingdomsPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<KingdomId>('eldoria');
  const [veilLiftedManually, setVeilLiftedManually] = useState(false);
  const { isSecretUnlocked } = useStory();

  usePageMeta(
    'Seven Kingdoms — Explore Aetheria',
    'Explore the interactive atlas of Eldoria, Veyrath, Sylvaris, Aqualis, Ignivar, Aerwyn, and the veiled sky-realm of Aetherion.',
  );

  const storyRevealedAetherion = isSecretUnlocked(13);
  const aetherionRevealed = storyRevealedAetherion || veilLiftedManually;
  const selected = KINGDOMS.find((k) => k.id === selectedId) || KINGDOMS[0];
  const isVeiledAetherion = selected.id === 'aetherion' && !aetherionRevealed;

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#B4935B]/20 pb-6">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.22em] text-[#B4935B]">
              Royal Cartography · Seven Realms
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl text-[#E2D2B5]">
              The Seven Kingdoms
            </h1>
            <p className="mt-2 max-w-2xl text-lg text-[#E2D2B5]/75">
              Six crowns anchored in earth, sea, forest, flame, shadow, and gale—and one kingdom
              veiled above the clouds.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setVeilLiftedManually((v) => !v)}
            className="inline-flex items-center gap-2 border border-[#B4935B]/45 bg-[#231D18] px-4 py-2.5 font-display text-xs uppercase tracking-[0.14em] text-[#E2D2B5] transition-colors hover:border-[#D4A857] hover:text-[#D4A857] self-start lg:self-auto whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D4A857]"
          >
            {aetherionRevealed ? (
              <>
                <EyeOff className="w-4 h-4 text-[#B4935B]" />
                <span>{storyRevealedAetherion ? 'Aetherion Unsealed (Story)' : 'Restore Cloud Veil'}</span>
              </>
            ) : (
              <>
                <Eye className="w-4 h-4 text-[#A78BFA]" />
                <span>Part the Cloud Veil (Reveal Aetherion)</span>
              </>
            )}
          </button>
        </div>

        {/* Kingdom Selector Strip */}
        <div
          role="tablist"
          aria-label="Select a Kingdom"
          className="mb-6 flex flex-wrap gap-2"
        >
          {KINGDOMS.map((k) => {
            const active = k.id === selectedId;
            const veiled = k.id === 'aetherion' && !aetherionRevealed;
            return (
              <button
                key={k.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(k.id)}
                className={`flex items-center gap-2 border px-3.5 py-2 font-display text-xs uppercase tracking-[0.12em] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D4A857] ${
                  active
                    ? 'border-[#D4A857] bg-[#30251E] text-[#F5EAD6] shadow-[0_0_16px_rgba(180,147,91,0.25)]'
                    : 'border-[#B4935B]/25 bg-[#1B1815] text-[#E2D2B5]/75 hover:border-[#B4935B]/60 hover:text-[#E2D2B5]'
                }`}
              >
                <span style={{ color: veiled ? '#A78BFA' : k.accentColor }}>
                  <KingdomCrest kingdomId={k.id} className="w-4 h-4" />
                </span>
                <span>{veiled ? 'VII · ???' : k.name}</span>
              </button>
            );
          })}
        </div>

        {/* Main Atlas + Dossier Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          {/* Interactive Map */}
          <div className="xl:col-span-7">
            <InteractiveRealmMap
              kingdoms={KINGDOMS}
              selectedId={selectedId}
              onSelect={setSelectedId}
              aetherionRevealed={aetherionRevealed}
            />
          </div>

          {/* Selected Kingdom Dossier Panel */}
          <div className="xl:col-span-5" role="tabpanel" aria-label={`${selected.name} details`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id + (isVeiledAetherion ? '-veiled' : '-open')}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="relative border border-[#B4935B]/40 bg-[#1E1915] p-6 sm:p-8 shadow-2xl"
              >
                <CornerFlourishes color={isVeiledAetherion ? '#A78BFA' : selected.accentColor} />

                {isVeiledAetherion ? (
                  <div className="py-6 text-center">
                    <div
                      className="mx-auto flex h-16 w-16 items-center justify-center border border-[#A78BFA]/40 bg-[#191523]"
                      style={{ color: '#A78BFA' }}
                    >
                      <KingdomCrest kingdomId="aetherion" className="w-9 h-9" />
                    </div>
                    <p className="mt-5 font-display text-xs uppercase tracking-[0.2em] text-[#A78BFA]">
                      The Seventh Realm · Erased From Mortal Maps
                    </p>
                    <h2 className="mt-2 font-display text-3xl text-[#E2D2B5]">Aetherion</h2>
                    <p className="mt-4 text-base leading-relaxed text-[#E2D2B5]/80">
                      Only faint chimes falling through winter clouds betray that something floats
                      above the storm-wall. Complete Chapter 13 (<em>The Lost Kingdom</em>) or part
                      the cloud veil above to unseal its archives.
                    </p>
                    <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setVeilLiftedManually(true)}
                        className="inline-flex items-center justify-center gap-2 border border-[#A78BFA]/60 bg-[#272038] px-5 py-2.5 font-display text-xs uppercase tracking-[0.14em] text-[#E2D2B5] hover:border-[#A78BFA]"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Part the Veil Now</span>
                      </button>
                      <Link
                        to="/story/13"
                        className="inline-flex items-center justify-center gap-2 border border-[#B4935B]/40 px-5 py-2.5 font-display text-xs uppercase tracking-[0.14em] text-[#D4A857] hover:border-[#D4A857]"
                      >
                        <span>Read Chapter 13</span>
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-start justify-between gap-4 border-b border-[#B4935B]/20 pb-5">
                      <div>
                        <p
                          className="font-display text-xs uppercase tracking-[0.18em]"
                          style={{ color: selected.accentColor }}
                        >
                          {selected.title}
                        </p>
                        <h2 className="mt-1 font-display text-3xl text-[#F5EAD6]">
                          {selected.name}
                        </h2>
                        <p className="mt-1 text-sm italic text-[#E2D2B5]/75">
                          {selected.element} · Capital: {selected.capital}
                        </p>
                      </div>
                      <div
                        className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#B4935B]/35 bg-[#151210]"
                        style={{ color: selected.accentColor }}
                      >
                        <KingdomCrest kingdomId={selected.id} className="w-8 h-8" />
                      </div>
                    </div>

                    {selected.image && (
                      <div className="mt-5 overflow-hidden border border-[#B4935B]/25">
                        <img
                          src={selected.image}
                          alt={`${selected.name} — ${selected.title}`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="aspect-[16/9] w-full object-cover"
                        />
                      </div>
                    )}

                    {/* Ruler & Guardian */}
                    <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-[#B4935B]/15 pb-5 text-sm">
                      <div>
                        <dt className="font-display text-[11px] uppercase tracking-[0.14em] text-[#B4935B]">
                          Ruling Authority
                        </dt>
                        <dd className="mt-1 text-[#E2D2B5]">{selected.ruler}</dd>
                      </div>
                      <div>
                        <dt className="font-display text-[11px] uppercase tracking-[0.14em] text-[#B4935B]">
                          Guardian Dragon
                        </dt>
                        <dd className="mt-1 text-[#E2D2B5]">{selected.guardianDragon}</dd>
                      </div>
                    </dl>

                    <div className="mt-5 space-y-4 text-base leading-relaxed text-[#E2D2B5]/85">
                      <div>
                        <h3 className="font-display text-xs uppercase tracking-[0.16em] text-[#B4935B]">
                          History
                        </h3>
                        <p className="mt-1.5">{selected.history}</p>
                      </div>

                      <div>
                        <h3 className="flex items-center gap-1.5 font-display text-xs uppercase tracking-[0.16em] text-[#B4935B]">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Magical Tradition</span>
                        </h3>
                        <p className="mt-1.5">{selected.magic}</p>
                      </div>

                      <div>
                        <h3 className="flex items-center gap-1.5 font-display text-xs uppercase tracking-[0.16em] text-[#B4935B]">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>Notable Landmarks</span>
                        </h3>
                        <ul className="mt-2 space-y-2">
                          {selected.locations.map((loc) => (
                            <li key={loc.name} className="text-sm">
                              <span className="font-semibold text-[#F2E7D2]">{loc.name}: </span>
                              <span className="text-[#E2D2B5]/75">{loc.description}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Hidden Secret */}
                      <div className="border border-[#B4935B]/30 bg-[#161310] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5 font-display text-xs uppercase tracking-[0.14em] text-[#D4A857]">
                            {isSecretUnlocked(selected.unlockChapter) ? (
                              <Shield className="w-3.5 h-3.5" />
                            ) : (
                              <Lock className="w-3.5 h-3.5" />
                            )}
                            <span>Royal Secret</span>
                          </span>
                          <span className="text-xs text-[#78918B] tabular-nums">
                            Chapter {selected.unlockChapter}
                          </span>
                        </div>
                        {isSecretUnlocked(selected.unlockChapter) || veilLiftedManually ? (
                          <p className="mt-2 text-sm italic text-[#E2D2B5]/90">{selected.secret}</p>
                        ) : (
                          <p className="mt-2 text-sm italic text-[#E2D2B5]/60">
                            Progress to Chapter {selected.unlockChapter} in the Storybook to reveal
                            this kingdom’s sealed truth.
                          </p>
                        )}
                      </div>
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
