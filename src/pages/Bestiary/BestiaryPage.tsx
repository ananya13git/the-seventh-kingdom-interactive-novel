import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Compass, Search, Sparkles, X } from 'lucide-react';
import { PageShell } from '../../components/layout/PageShell';
import { CornerFlourishes, IlluminatedPlate } from '../../components/decorations/RoyalOrnaments';
import { CREATURES } from '../../data/creatures/creaturesData';
import { Creature, CreatureCategory } from '../../types/story';
import { usePageMeta } from '../../hooks/usePageMeta';

const CATEGORIES: CreatureCategory[] = [
  'All',
  'Dragons & Sky',
  'Woodland Spirits',
  'Royal Companions',
  'Ancient Guardians',
];

export const BestiaryPage: React.FC = () => {
  const [category, setCategory] = useState<CreatureCategory>('All');
  const [query, setQuery] = useState('');
  const [selectedCreature, setSelectedCreature] = useState<Creature | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  usePageMeta(
    'Enchanted Bestiary — The Seventh Kingdom',
    'Browse thirteen legendary creatures of Aetheria—from ancient dragons and star unicorns to talking foxes and magical owls.',
  );

  useEffect(() => {
    if (!selectedCreature) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCreature(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      lastFocusedRef.current?.focus();
    };
  }, [selectedCreature]);

  const filtered = useMemo(() => {
    return CREATURES.filter((c) => {
      const matchCat = category === 'All' || c.category === category;
      const q = query.trim().toLowerCase();
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.species.toLowerCase().includes(q) ||
        c.habitat.toLowerCase().includes(q) ||
        c.rarity.toLowerCase().includes(q) ||
        c.history.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [category, query]);

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8 border-b border-[#B4935B]/20 pb-6">
          <p className="font-display text-xs uppercase tracking-[0.22em] text-[#B4935B]">
            Naturalist Folio · Thirteen Legendary Species
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl text-[#E2D2B5]">
            The Enchanted Bestiary
          </h1>
          <p className="mt-2 max-w-2xl text-lg text-[#E2D2B5]/75">
            From immortal dragons and starlight unicorns to sharp-tongued silver foxes who wander
            between seven realms.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div role="tablist" aria-label="Filter creatures by category" className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`border px-3.5 py-2 font-display text-xs uppercase tracking-[0.12em] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D4A857] ${
                    active
                      ? 'border-[#D4A857] bg-[#30251E] text-[#F5EAD6]'
                      : 'border-[#B4935B]/25 bg-[#1B1815] text-[#E2D2B5]/75 hover:border-[#B4935B]/60 hover:text-[#E2D2B5]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B4935B]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search creature or habitat..."
              aria-label="Search creatures"
              className="w-full border border-[#B4935B]/30 bg-[#1B1815] py-2 pl-9 pr-4 text-sm text-[#E2D2B5] placeholder:text-[#E2D2B5]/45 focus:border-[#D4A857] focus:outline-none"
            />
          </div>
        </div>

        {/* Creature Cards Grid */}
        {filtered.length === 0 ? (
          <div className="border border-[#B4935B]/25 bg-[#1B1815] p-12 text-center">
            <p className="font-display text-lg text-[#E2D2B5]">No creatures match your ledger query.</p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setQuery('');
              }}
              className="mt-4 border border-[#B4935B]/50 px-5 py-2 font-display text-xs uppercase tracking-[0.14em] text-[#D4A857]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((creature) => (
              <motion.button
                key={creature.id}
                type="button"
                layout
                onClick={() => setSelectedCreature(creature)}
                className="group relative flex flex-col overflow-hidden border border-[#B4935B]/30 bg-[#1C1714] text-left transition-all duration-200 hover:border-[#D4A857]/80 hover:bg-[#231D19] focus-visible:outline-2 focus-visible:outline-[#D4A857]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#14110F]">
                  {creature.image ? (
                    <img
                      src={creature.image}
                      alt={creature.name}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-[50%_22%] transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <IlluminatedPlate
                      creature={creature}
                      className="h-full w-full border-0 p-4 [&_svg]:w-24 [&_svg]:h-24 [&_div.mt-4]:mt-2"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#B4935B]">
                      <span>{creature.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="italic">{creature.species}</span>
                    </div>
                    <h2 className="mt-2 font-display text-xl text-[#F5EAD6] group-hover:text-[#D4A857] transition-colors">
                      {creature.name}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#E2D2B5]/75">
                      {creature.personality}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#B4935B]/15 pt-3 text-xs text-[#78918B]">
                    <span className="truncate">{creature.habitat}</span>
                    <span className="font-display uppercase tracking-[0.12em] text-[#B4935B] shrink-0">
                      Inspect
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </section>

      {/* Creature Profile Modal */}
      <AnimatePresence>
        {selectedCreature && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0A09]/85 p-4 backdrop-blur-sm"
            onClick={() => setSelectedCreature(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="creature-modal-title"
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#B4935B]/55 bg-[#1B1714] p-6 sm:p-8 shadow-2xl"
            >
              <CornerFlourishes color={selectedCreature.accentColor} />

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelectedCreature(null)}
                aria-label="Close creature dossier"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center border border-[#B4935B]/35 bg-[#171513] text-[#E2D2B5] hover:border-[#D4A857] hover:text-[#D4A857] focus-visible:outline-2 focus-visible:outline-[#D4A857]"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-5">
                  {selectedCreature.image ? (
                    <img
                      src={selectedCreature.image}
                      alt={selectedCreature.name}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] md:aspect-[3/4] w-full border border-[#B4935B]/30 object-cover object-[50%_22%]"
                    />
                  ) : (
                    <IlluminatedPlate
                      creature={selectedCreature}
                      className="aspect-[4/3] md:aspect-[3/4] w-full"
                    />
                  )}
                </div>

                <div className="md:col-span-7 space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#B4935B]">
                      <span>{selectedCreature.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedCreature.rarity}</span>
                    </div>
                    <h2
                      id="creature-modal-title"
                      className="mt-1 font-display text-2xl sm:text-3xl text-[#F5EAD6]"
                    >
                      {selectedCreature.name}
                    </h2>
                    <p className="text-sm italic text-[#B4935B]">{selectedCreature.species}</p>
                  </div>

                  <div className="border-t border-[#B4935B]/20 pt-3 text-sm">
                    <p className="flex items-center gap-1.5 font-display text-[11px] uppercase tracking-[0.14em] text-[#B4935B]">
                      <Compass className="w-3.5 h-3.5" />
                      <span>Primary Habitat</span>
                    </p>
                    <p className="mt-1 text-[#E2D2B5]/90">{selectedCreature.habitat}</p>
                  </div>

                  <div className="text-sm">
                    <p className="flex items-center gap-1.5 font-display text-[11px] uppercase tracking-[0.14em] text-[#B4935B]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Innate Abilities</span>
                    </p>
                    <ul className="mt-1.5 space-y-1 text-[#E2D2B5]/85">
                      {selectedCreature.abilities.map((ab) => (
                        <li key={ab}>— {ab}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="text-sm">
                    <p className="font-display text-[11px] uppercase tracking-[0.14em] text-[#B4935B]">
                      Temperament &amp; Behaviour
                    </p>
                    <p className="mt-1 text-[#E2D2B5]/85">{selectedCreature.personality}</p>
                  </div>

                  <div className="text-sm">
                    <p className="font-display text-[11px] uppercase tracking-[0.14em] text-[#B4935B]">
                      Legendary History
                    </p>
                    <p className="mt-1 leading-relaxed text-[#E2D2B5]/85">
                      {selectedCreature.history}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
};
