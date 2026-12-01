import React from 'react';
import { motion } from 'motion/react';
import { Kingdom, KingdomId } from '../../types/story';
import { KingdomCrest } from '../decorations/RoyalOrnaments';

interface InteractiveRealmMapProps {
  kingdoms: Kingdom[];
  selectedId: KingdomId;
  onSelect: (id: KingdomId) => void;
  aetherionRevealed: boolean;
}

export const InteractiveRealmMap: React.FC<InteractiveRealmMapProps> = ({
  kingdoms,
  selectedId,
  onSelect,
  aetherionRevealed,
}) => {
  return (
    <div className="relative w-full overflow-hidden border border-[#B4935B]/35 bg-[#1B1815] shadow-2xl">
      {/* Decorative Map Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#B4935B]/20 bg-[#231C17] px-5 py-3">
        <span className="font-display text-xs uppercase tracking-[0.16em] text-[#B4935B]">
          Cartographic Folio · Realm of Six Crowns &amp; Sky-Veil
        </span>
        <span className="text-xs italic text-[#E2D2B5]/70">
          Select any kingdom banner to inspect its royal dossier
        </span>
      </div>

      {/* Illustrated Cartographic Folio Canvas */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#151A1D]">
        <img
          src="/assets/aistudio/image_20cc66f4.png"
          alt="Illustrated map of The Seven Kingdoms showing Eldoria, Veyrath, Sylvaris, Aerwyn, Aqualis, Ignivar, and Aetherion"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover select-none"
        />

        {/* Subtle Edge Vignette for Seamless Obsidian Framing */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_32px_rgba(12,10,9,0.55)]"
        />

        {/* Interactive Kingdom Hotspots Aligned to Painted Banners */}
        {kingdoms.map((k) => {
          const isSelected = k.id === selectedId;
          const isAetherion = k.id === 'aetherion';
          const veiled = isAetherion && !aetherionRevealed;

          return (
            <motion.button
              key={k.id}
              type="button"
              onClick={() => onSelect(k.id)}
              aria-pressed={isSelected}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{
                left: `${k.mapPosition.x}%`,
                top: `${k.mapPosition.y}%`,
              }}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 w-[17%] h-[10.5%] min-w-[68px] min-h-[30px] rounded-sm transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A857] ${
                veiled
                  ? 'border border-[#A78BFA]/70 bg-[#181324]/92 backdrop-blur-md shadow-[0_0_24px_rgba(167,139,250,0.4)] hover:border-[#C4B5FD]'
                  : isSelected
                    ? 'border-2 border-[#D4A857] bg-[#D4A857]/12 shadow-[0_0_24px_rgba(212,168,87,0.75)]'
                    : 'border border-transparent hover:border-[#D4A857]/80 hover:bg-[#D4A857]/10 hover:shadow-[0_0_16px_rgba(212,168,87,0.4)]'
              }`}
              aria-label={`Inspect ${veiled ? 'The Veiled Seventh Kingdom (Aetherion)' : `${k.name}, ${k.title}`}`}
            >
              {veiled ? (
                <span className="flex h-full w-full items-center justify-center gap-1.5 px-2">
                  <span style={{ color: '#A78BFA' }}>
                    <KingdomCrest kingdomId={k.id} className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                  <span className="font-display text-[9px] sm:text-[11px] uppercase tracking-[0.12em] text-[#E9DDFB] whitespace-nowrap">
                    VII · Veiled
                  </span>
                </span>
              ) : (
                isSelected && (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-1 -left-1 h-2.5 w-2.5 border-t-2 border-l-2 border-[#F5EAD6]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-1 -right-1 h-2.5 w-2.5 border-t-2 border-r-2 border-[#F5EAD6]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-1 -left-1 h-2.5 w-2.5 border-b-2 border-l-2 border-[#F5EAD6]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-1 -right-1 h-2.5 w-2.5 border-b-2 border-r-2 border-[#F5EAD6]"
                    />
                  </>
                )
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
