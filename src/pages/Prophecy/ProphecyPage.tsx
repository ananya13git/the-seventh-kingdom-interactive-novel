import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Compass } from 'lucide-react';
import { PageShell } from '../../components/layout/PageShell';
import { CornerFlourishes, RoyalEmblem } from '../../components/decorations/RoyalOrnaments';
import { CENTRAL_PROPHECY, PROPHECY_SECTIONS } from '../../data/lore/loreData';
import { usePageMeta } from '../../hooks/usePageMeta';

export const ProphecyPage: React.FC = () => {
  usePageMeta(
    'The Ancient Prophecy — The Seventh Kingdom',
    'Read the illuminated chronicle of Aetheria before the seven kingdoms, the arrival of the dragons, and the ancient prophecy.',
  );

  return (
    <PageShell>
      {/* Header Banner */}
      <section className="border-b border-[#B4935B]/20 bg-[#1B1714] py-14 px-4 sm:px-6 lg:px-8 text-center">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto mb-4 flex justify-center text-[#B4935B]">
            <RoyalEmblem className="w-9 h-9" />
          </div>
          <p className="font-display text-xs uppercase tracking-[0.24em] text-[#B4935B]">
            Prologue Chronicle · Pre-Sundering Archive
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-[0.06em] text-[#E2D2B5]">
            The Ancient Prophecy
          </h1>
          <p className="mt-4 text-lg italic text-[#E2D2B5]/75">
            Transcribed from the charred vellum leaves recovered beneath Solspire Citadel.
          </p>
        </div>
      </section>

      {/* Parchment Manuscript Body */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-14">
        <div className="parchment-surface relative border border-[#B4935B]/70 px-6 py-12 sm:px-14 sm:py-16 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
          <CornerFlourishes color="#563A43" />

          <div className="space-y-14">
            {PROPHECY_SECTIONS.map((section, idx) => (
              <motion.article
                key={section.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx === 0 ? 0 : 0.05 }}
                className="border-b border-[#30251E]/15 pb-12 last:border-b-0 last:pb-0"
              >
                <div className="flex flex-wrap items-baseline gap-3 text-xs font-display uppercase tracking-[0.18em] text-[#563A43]">
                  <span>Chronicle {section.roman}</span>
                  <span aria-hidden="true">·</span>
                  <span>{section.subtitle}</span>
                </div>

                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#241C16]">
                  {section.title}
                </h2>

                <div className="mt-5 space-y-4 text-lg sm:text-xl leading-[1.78] text-[#2D221A]">
                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx} className={pIdx === 0 && idx === 0 ? 'story-drop-cap-parchment' : ''}>
                      {para}
                    </p>
                  ))}
                </div>

                {section.image && (
                  <figure className="mt-8 border border-[#30251E]/25 bg-[#171513] p-2 shadow-lg">
                    <img
                      src={section.image}
                      alt={section.imageCaption || section.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="aspect-[16/9] w-full object-cover"
                    />
                    {section.imageCaption && (
                      <figcaption className="px-3 py-2 text-center text-sm italic text-[#E2D2B5]/80">
                        {section.imageCaption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </motion.article>
            ))}

            {/* Centerpiece Gilded Prophecy Block */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="relative border border-[#B4935B] bg-[#1A1613] px-6 py-10 sm:px-12 sm:py-12 text-center text-[#E2D2B5] shadow-xl"
            >
              <CornerFlourishes color="#D4A857" />
              <p className="font-display text-xs uppercase tracking-[0.24em] text-[#B4935B]">
                The Spoken Verse of the Seventh Seal
              </p>
              <blockquote className="mt-5 font-serif text-2xl sm:text-3xl italic leading-relaxed text-[#F5EAD6]">
                “{CENTRAL_PROPHECY}”
              </blockquote>
              <div className="mx-auto mt-6 h-px w-32 bg-[#B4935B]/60" />
              <p className="mt-4 text-sm italic text-[#B4935B]">
                Inscribed before the storm closed over Aetherion
              </p>
            </motion.div>
          </div>

          {/* Action Transition */}
          <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 border-t border-[#30251E]/20 pt-10">
            <Link
              to="/story/1"
              className="inline-flex items-center justify-center gap-3 border border-[#563A43] bg-[#563A43] px-7 py-3.5 font-display text-xs uppercase tracking-[0.16em] text-[#F5EAD6] transition-colors hover:bg-[#6B4853] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#563A43]"
            >
              <span>Enter Chapter I: The Crown of Eldoria</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/kingdoms"
              className="inline-flex items-center justify-center gap-2 border border-[#30251E]/40 px-6 py-3.5 font-display text-xs uppercase tracking-[0.16em] text-[#30251E] transition-colors hover:bg-[#30251E]/10 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#30251E]"
            >
              <Compass className="w-4 h-4" />
              <span>View the Seven Kingdoms Map</span>
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
};
