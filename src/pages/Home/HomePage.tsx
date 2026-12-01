import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Compass, Crown, ScrollText, Sparkles } from 'lucide-react';
import { PageShell } from '../../components/layout/PageShell';
import { AtmosphereParticles, SoaringDragons } from '../../components/animations/AtmosphereParticles';
import { CornerFlourishes, RoyalEmblem } from '../../components/decorations/RoyalOrnaments';
import { ART_ASSETS } from '../../data/assets';
import { useStory } from '../../context/StoryContext';
import { usePageMeta } from '../../hooks/usePageMeta';

export const HomePage: React.FC = () => {
  const { currentChapter, completedChapters } = useStory();
  const hasProgress = currentChapter > 1 || completedChapters.length > 0;

  usePageMeta(
    'The Seventh Kingdom — Enter Aetheria',
    'Some kingdoms are conquered. Some are forgotten. And some are hidden for a reason. Enter the interactive fantasy novel and world of Aetheria.',
  );

  return (
    <PageShell>
      {/* Full-Screen Cinematic Entrance */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden">
        {/* Background Castle Artwork */}
        <img
          src={ART_ASSETS.eldoriaCastle}
          alt="The mountain castle of Eldoria perched above misty waterfalls under a twilight sky"
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center scale-[1.03]"
        />

        {/* Atmospheric Mist & Contrast Scrim */}
        <div
          aria-hidden="true"
          className="animate-mist pointer-events-none absolute -inset-12 opacity-40"
          style={{
            background:
              'radial-gradient(ellipse at 30% 60%, rgba(120,145,139,0.28) 0%, transparent 55%), radial-gradient(ellipse at 72% 45%, rgba(180,147,91,0.18) 0%, transparent 50%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#171513]/75 via-[#171513]/45 to-[#171513]"
        />

        {/* Animated Dragons & Floating Embers */}
        <SoaringDragons />
        <AtmosphereParticles density="rich" />

        {/* Central Hero Lockup */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mx-auto max-w-4xl px-6 py-20 text-center"
        >
          <div className="mx-auto mb-6 flex w-fit items-center justify-center text-[#D4A857]">
            <RoyalEmblem className="w-12 h-12 drop-shadow-[0_0_16px_rgba(212,168,87,0.45)]" />
          </div>

          <p className="font-display text-xs sm:text-sm uppercase tracking-[0.28em] text-[#B4935B]">
            An Original Five-Part Fantasy Novel
          </p>

          <h1 className="mt-4 font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[0.08em] text-[#F2E7D2] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
            THE SEVENTH KINGDOM
          </h1>

          <div className="mx-auto my-6 h-px w-48 bg-gradient-to-r from-transparent via-[#B4935B] to-transparent" />

          <p className="mx-auto max-w-2xl text-xl sm:text-2xl italic leading-relaxed text-[#E2D2B5]/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            Some kingdoms are conquered. Some are forgotten. And some are hidden for a reason.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/prophecy"
              className="group inline-flex min-w-[220px] items-center justify-center gap-3 border border-[#D4A857] bg-[#30251E]/95 px-7 py-3.5 font-display text-xs sm:text-sm uppercase tracking-[0.16em] text-[#F5EAD6] shadow-[0_0_24px_rgba(180,147,91,0.28)] transition-all duration-200 hover:bg-[#423228] hover:shadow-[0_0_32px_rgba(212,168,87,0.48)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D4A857]"
            >
              <span>Begin the Story</span>
              <ArrowRight className="w-4 h-4 text-[#D4A857] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/kingdoms"
              className="inline-flex min-w-[220px] items-center justify-center gap-3 border border-[#B4935B]/55 bg-[#171513]/75 px-7 py-3.5 font-display text-xs sm:text-sm uppercase tracking-[0.16em] text-[#E2D2B5] backdrop-blur-sm transition-all duration-200 hover:border-[#D4A857] hover:bg-[#241E1A] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D4A857]"
            >
              <Compass className="w-4 h-4 text-[#B4935B]" />
              <span>Explore Aetheria</span>
            </Link>
          </div>

          {hasProgress && (
            <div className="mt-6">
              <Link
                to={`/story/${currentChapter}`}
                className="inline-flex items-center gap-2 text-sm italic text-[#D4A857] hover:text-[#F2E7D2] transition-colors underline underline-offset-4 decoration-[#B4935B]/50 focus-visible:outline-2 focus-visible:outline-[#D4A857]"
              >
                <BookOpen className="w-4 h-4" />
                <span>
                  Resume Your Reading · Chapter {currentChapter} ({completedChapters.length}/20 completed)
                </span>
              </Link>
            </div>
          )}
        </motion.div>
      </section>

      {/* Curated Gateway Across the Universe */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#B4935B]/20 pb-6">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.2em] text-[#B4935B]">
              Enter the Chronicles
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl text-[#E2D2B5]">
              An Illustrated World of Seven Crowns
            </h2>
          </div>
          <p className="max-w-md text-base text-[#E2D2B5]/75">
            Read the complete twenty-chapter novel or inspect the maps, royal dossiers, creatures,
            and sealed parchments woven into its lore.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              to: '/prophecy',
              icon: ScrollText,
              kicker: 'Prologue · Six Ages',
              title: 'The Ancient Prophecy',
              desc: 'Read the illuminated chronicle of seven dragons, the Sundering, and the prophecy of light and shadow.',
            },
            {
              to: '/kingdoms',
              icon: Compass,
              kicker: 'World Atlas · 7 Realms',
              title: 'The Seven Kingdoms',
              desc: 'Navigate Eldoria, Veyrath, Sylvaris, Aqualis, Ignivar, Aerwyn, and the veiled sky-city of Aetherion.',
            },
            {
              to: '/archives',
              icon: Crown,
              kicker: 'Dossiers · 10 Figures',
              title: 'The Royal Archives',
              desc: 'Inspect royal portraits, bloodline histories, and hidden secrets that unlock as the story unfolds.',
            },
            {
              to: '/story/1',
              icon: Sparkles,
              kicker: '5 Parts · 20 Chapters',
              title: 'The Complete Storybook',
              desc: 'Immerse yourself in the full illustrated novel with bookmarks, ambient harp audio, and secret unlocks.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="group relative flex flex-col justify-between border border-[#B4935B]/25 bg-[#1F1A16] p-7 transition-all duration-200 hover:border-[#D4A857]/70 hover:bg-[#27201B] focus-visible:outline-2 focus-visible:outline-[#D4A857]"
              >
                <CornerFlourishes color="#B4935B" />
                <div>
                  <div className="flex items-center justify-between text-xs text-[#B4935B]">
                    <span className="font-display uppercase tracking-[0.14em]">{card.kicker}</span>
                    <Icon className="w-4 h-4 opacity-80 group-hover:opacity-100" />
                  </div>
                  <h3 className="mt-4 font-display text-xl text-[#E2D2B5] group-hover:text-[#F4E9D5]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#E2D2B5]/75">{card.desc}</p>
                </div>

                <div className="mt-6 flex items-center gap-2 font-display text-xs uppercase tracking-[0.14em] text-[#B4935B] group-hover:text-[#D4A857]">
                  <span>Enter</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
};
