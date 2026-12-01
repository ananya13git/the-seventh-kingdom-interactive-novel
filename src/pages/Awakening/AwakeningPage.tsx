import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, BookOpen, RotateCcw, Sparkles } from 'lucide-react';
import { PageShell } from '../../components/layout/PageShell';
import { AtmosphereParticles } from '../../components/animations/AtmosphereParticles';
import { CornerFlourishes, RoyalEmblem } from '../../components/decorations/RoyalOrnaments';
import { ART_ASSETS } from '../../data/assets';
import { useStory } from '../../context/StoryContext';
import { usePageMeta } from '../../hooks/usePageMeta';

interface EpilogueStage {
  id: string;
  kicker: string;
  title: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
}

const STAGES: EpilogueStage[] = [
  {
    id: 'sacrifice',
    kicker: 'Act I of the Awakening · Mount Vael-Ash',
    title: 'The Seventh Flame',
    image: ART_ASSETS.aurethDragon,
    imageAlt: 'Elder golden dragon Aureth spreading luminous wings at dawn',
    paragraphs: [
      'When the Hollow King tore open the sky to drown worldly sorrow in silence, Aeloria pressed her golden key into the Covenant Heart and offered her own memories to break Elarion’s chains.',
      'Uniting with elder golden Aureth, Elarion’s awakening caught every unraveling mortal memory safely in radiant fire—shattering the ivory mask. In his final waking breath, Lord Vaelen remembered Queen Seraphine’s face, whispered an apology to his broken family, and passed peacefully into starlight.',
    ],
  },
  {
    id: 'return',
    kicker: 'Act II of the Awakening · Above Six Crowns',
    title: 'The Forgotten Kingdom Returns',
    image: ART_ASSETS.aetherionSky,
    imageAlt: 'Aetherion floating sky kingdom glowing above sunlit clouds',
    paragraphs: [
      'Across a clearing dawn sky, seven floating ivory islands descended through parting clouds until Aetherion’s bridges aligned once more above six mortal realms—releasing Seraphine from the barrier-tether and restoring Lumi’s vanished memories.',
      'Aeloria lived—yet she awoke gazing into Kael Draven’s bruised face with calm, unfamiliar emerald eyes, remembering nothing of libraries by candlelight or twin moons above Veyrath.',
    ],
  },
  {
    id: 'seven-years',
    kicker: 'Act III of the Awakening · Seven Years Later',
    title: 'Where the Stars Remember',
    image: ART_ASSETS.aetherionSky,
    imageAlt: 'The Well of Remembered Stars in Aetherion seven years later',
    paragraphs: [
      'For seven quiet winters, Kael stayed faithfully beside her—never demanding she recall yesterday, only sharing spiced tea during storms, walking beside starlit waterfalls, and teaching her heart why it already trusted his voice.',
      'On the seventh anniversary, golden Aureth bowed beside the Well of Remembered Stars and breathed a single drop of stored starlight onto her crescent mark. Every hidden memory bloomed back at once—and Aeloria threw her arms around the prince who had never left.',
    ],
  },
];

export const AwakeningPage: React.FC = () => {
  const [stageIndex, setStageIndex] = useState(0);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const { resetProgress } = useStory();
  const navigate = useNavigate();

  usePageMeta(
    'The Final Awakening — The Seventh Kingdom',
    'Experience the emotional climax, the return of Aetherion, and the seven-year epilogue of The Seventh Kingdom.',
  );

  const isFinalCard = stageIndex === STAGES.length;
  const currentStage = STAGES[Math.min(stageIndex, STAGES.length - 1)];

  const handleConfirmReset = () => {
    resetProgress();
    setConfirmingReset(false);
    navigate('/prophecy');
  };

  return (
    <PageShell>
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden py-14 px-4 sm:px-6 lg:px-8">
        {/* Full-screen dynamic artwork backdrop */}
        <AnimatePresence mode="wait">
          <motion.img
            key={isFinalCard ? 'final-bg' : currentStage.id}
            src={isFinalCard ? ART_ASSETS.aetherionSky : currentStage.image}
            alt={isFinalCard ? 'Aetherion restored beneath violet stars' : currentStage.imageAlt}
            decoding="async"
            referrerPolicy="no-referrer"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 0.42, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#171513]/85 via-[#171513]/65 to-[#171513]"
        />
        <AtmosphereParticles density="rich" />

        <div className="relative z-10 mx-auto max-w-4xl w-full">
          {/* Stage Progress Indicator */}
          <div className="mb-8 flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Awakening acts">
            {[...STAGES.map((s, i) => ({ label: `Act ${i + 1}`, idx: i })), { label: 'Title Card', idx: STAGES.length }].map(
              (tab) => (
                <button
                  key={tab.label}
                  type="button"
                  role="tab"
                  aria-selected={stageIndex === tab.idx}
                  onClick={() => {
                    setConfirmingReset(false);
                    setStageIndex(tab.idx);
                  }}
                  className={`border px-3.5 py-1.5 font-display text-xs uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-[#D4A857] ${
                    stageIndex === tab.idx
                      ? 'border-[#D4A857] bg-[#30251E] text-[#F5EAD6]'
                      : 'border-[#B4935B]/30 bg-[#171513]/80 text-[#E2D2B5]/70 hover:border-[#B4935B]'
                  }`}
                >
                  {tab.label}
                </button>
              ),
            )}
          </div>

          <AnimatePresence mode="wait">
            {!isFinalCard ? (
              <motion.div
                key={currentStage.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="relative border border-[#B4935B]/45 bg-[#171513]/88 p-6 sm:p-12 backdrop-blur-md shadow-2xl"
              >
                <CornerFlourishes color="#D4A857" />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-5 overflow-hidden border border-[#B4935B]/35">
                    <img
                      src={currentStage.image}
                      alt={currentStage.imageAlt}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] md:aspect-[3/4] w-full object-cover"
                    />
                  </div>

                  <div className="md:col-span-7">
                    <p className="font-display text-xs uppercase tracking-[0.2em] text-[#B4935B]">
                      {currentStage.kicker}
                    </p>
                    <h1 className="mt-2 font-display text-3xl sm:text-4xl text-[#F5EAD6]">
                      {currentStage.title}
                    </h1>
                    <div className="mt-5 space-y-4 font-serif text-lg sm:text-xl leading-relaxed text-[#E2D2B5]/90">
                      {currentStage.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setStageIndex((i) => i + 1)}
                        className="inline-flex items-center gap-2 border border-[#D4A857] bg-[#30251E] px-6 py-3 font-display text-xs uppercase tracking-[0.14em] text-[#F5EAD6] hover:bg-[#3F3128] focus-visible:outline-2 focus-visible:outline-[#D4A857]"
                      >
                        <span>
                          {stageIndex < STAGES.length - 1
                            ? 'Next Epilogue Scene'
                            : 'Reveal Final Title Card'}
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#D4A857]" />
                      </button>

                      <Link
                        to="/story/20"
                        className="inline-flex items-center gap-2 border border-[#B4935B]/40 px-5 py-3 font-display text-xs uppercase tracking-[0.14em] text-[#E2D2B5] hover:border-[#D4A857]"
                      >
                        <span>Read Full Chapter 20</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="final-card"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="relative border border-[#D4A857]/70 bg-[#171513]/90 px-6 py-14 sm:px-14 sm:py-20 text-center backdrop-blur-md shadow-[0_0_60px_rgba(180,147,91,0.22)]"
              >
                <CornerFlourishes color="#D4A857" />

                <div className="mx-auto mb-6 flex justify-center text-[#D4A857]">
                  <RoyalEmblem className="w-14 h-14" />
                </div>

                <p className="font-display text-xs uppercase tracking-[0.26em] text-[#B4935B]">
                  Epilogue Complete · The Seventh Kingdom
                </p>

                <blockquote className="mx-auto mt-6 max-w-2xl font-serif text-2xl sm:text-4xl italic leading-relaxed text-[#F5EAD6]">
                  “Some memories never truly disappear. And some stories are destined to be
                  remembered forever.”
                </blockquote>

                <div className="mx-auto my-8 h-px w-40 bg-gradient-to-r from-transparent via-[#B4935B] to-transparent" />

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    to="/prophecy"
                    className="inline-flex items-center gap-2.5 border border-[#D4A857] bg-[#30251E] px-7 py-3.5 font-display text-xs uppercase tracking-[0.16em] text-[#F5EAD6] hover:bg-[#413229]"
                  >
                    <BookOpen className="w-4 h-4 text-[#D4A857]" />
                    <span>Read Again From Prologue (Keep Progress)</span>
                  </Link>

                  <Link
                    to="/archives"
                    className="inline-flex items-center gap-2 border border-[#B4935B]/45 px-6 py-3.5 font-display text-xs uppercase tracking-[0.16em] text-[#E2D2B5] hover:border-[#D4A857]"
                  >
                    <Sparkles className="w-4 h-4 text-[#B4935B]" />
                    <span>Explore Royal Archives</span>
                  </Link>
                </div>

                {/* Safe Replay Reset Confirmation */}
                <div className="mt-8 border-t border-[#B4935B]/20 pt-6">
                  {!confirmingReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmingReset(true)}
                      className="inline-flex items-center gap-2 text-xs font-display uppercase tracking-[0.14em] text-[#78918B] hover:text-[#D4A857] transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Saved Progress &amp; Start Fresh</span>
                    </button>
                  ) : (
                    <div
                      role="alertdialog"
                      aria-label="Confirm progress reset"
                      className="mx-auto max-w-md border border-[#563A43] bg-[#1E1518] p-4 text-center"
                    >
                      <p className="text-sm text-[#E2D2B5]">
                        Resetting will clear completed chapters, bookmarks, and uncovered parchment
                        clues. Proceed?
                      </p>
                      <div className="mt-4 flex items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={handleConfirmReset}
                          className="border border-[#B4935B] bg-[#563A43] px-4 py-2 font-display text-xs uppercase tracking-[0.12em] text-[#F5EAD6] hover:bg-[#6A4752]"
                        >
                          Confirm Reset
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmingReset(false)}
                          className="border border-[#B4935B]/40 px-4 py-2 font-display text-xs uppercase tracking-[0.12em] text-[#E2D2B5]"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </PageShell>
  );
};
