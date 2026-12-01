import React from 'react';
import { Character, Creature, KingdomId } from '../../types/story';

export const RoyalEmblem: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.55" />
    <path
      d="M32 7L36 19L49 17L40 28L51 37L38 40L39 54L32 43L25 54L26 40L13 37L24 28L15 17L28 19L32 7Z"
      stroke="currentColor"
      strokeWidth="1.4"
      fill="currentColor"
      fillOpacity="0.12"
    />
    <path
      d="M37 22C31.5 22.8 27.5 27.5 28.2 33C28.8 37.8 32.8 41.2 37.4 41.2C32.4 43 26.8 40.5 25 35.5C23.2 30.5 25.8 24.8 30.8 23C32.8 22.2 35 22 37 22Z"
      fill="currentColor"
    />
  </svg>
);

export const CornerFlourishes: React.FC<{ color?: string }> = ({ color = '#B4935B' }) => (
  <div className="pointer-events-none absolute inset-0" aria-hidden="true">
    {/* Top Left */}
    <svg className="absolute top-2 left-2 w-6 h-6" viewBox="0 0 24 24" fill="none">
      <path d="M2 14V2H14" stroke={color} strokeWidth="1.2" strokeOpacity="0.7" />
      <path d="M5 9V5H9" stroke={color} strokeWidth="1" strokeOpacity="0.45" />
    </svg>
    {/* Top Right */}
    <svg className="absolute top-2 right-2 w-6 h-6" viewBox="0 0 24 24" fill="none">
      <path d="M22 14V2H10" stroke={color} strokeWidth="1.2" strokeOpacity="0.7" />
      <path d="M19 9V5H15" stroke={color} strokeWidth="1" strokeOpacity="0.45" />
    </svg>
    {/* Bottom Left */}
    <svg className="absolute bottom-2 left-2 w-6 h-6" viewBox="0 0 24 24" fill="none">
      <path d="M2 10V22H14" stroke={color} strokeWidth="1.2" strokeOpacity="0.7" />
      <path d="M5 15V19H9" stroke={color} strokeWidth="1" strokeOpacity="0.45" />
    </svg>
    {/* Bottom Right */}
    <svg className="absolute bottom-2 right-2 w-6 h-6" viewBox="0 0 24 24" fill="none">
      <path d="M22 10V22H10" stroke={color} strokeWidth="1.2" strokeOpacity="0.7" />
      <path d="M19 15V19H15" stroke={color} strokeWidth="1" strokeOpacity="0.45" />
    </svg>
  </div>
);

export const KingdomCrest: React.FC<{ kingdomId: KingdomId; className?: string }> = ({
  kingdomId,
  className = 'w-10 h-10',
}) => {
  switch (kingdomId) {
    case 'eldoria':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M24 4V11M24 37V44M4 24H11M37 24H44M10 10L15 15M33 33L38 38M38 10L33 15M15 33L10 38"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <circle cx="24" cy="24" r="3.5" fill="currentColor" />
        </svg>
      );
    case 'veyrath':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M31 10C22.5 11.5 16.5 19 18 27.5C19.3 34.8 25.5 39.8 32.5 39.8C24.5 42 15.8 37.6 13.2 29.8C10.5 21.8 14.8 13.2 22.8 10.6C25.5 9.8 28.4 9.6 31 10Z"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path d="M24 18L30 24L24 30L18 24L24 18Z" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'sylvaris':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 7C17 15 14 23 18 33C20.5 36.5 24 39 24 39C24 39 27.5 36.5 30 33C34 23 31 15 24 7Z"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path d="M24 13V41M24 22L18 18M24 28L30 24" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'aqualis':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M24 8V40M15 14V24C15 28 24 30 24 30C24 30 33 28 33 24V14" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 35C14 32 18 38 24 35C30 32 34 38 38 35" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'ignivar':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 7C26 14 34 19 34 28C34 34.6 29.5 40 24 40C18.5 40 14 34.6 14 28C14 22 18 17 20 13C21 17 22.5 18 24 7Z"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path d="M24 23L28 31H20L24 23Z" fill="currentColor" />
        </svg>
      );
    case 'aerwyn':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M9 22C16 16 25 16 33 12C29 19 25 23 19 26" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 31C20 27 29 27 39 22C34 29 28 34 18 36" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'aetherion':
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
          <path
            d="M24 9L27 21L39 24L27 27L24 39L21 27L9 24L21 21L24 9Z"
            stroke="currentColor"
            strokeWidth="1.4"
            fill="currentColor"
            fillOpacity="0.2"
          />
        </svg>
      );
  }
};

export const WaxSeal: React.FC<{
  color: 'burgundy' | 'gold' | 'teal';
  initial: string;
  className?: string;
}> = ({ color, initial, className = 'w-14 h-14' }) => {
  const palette = {
    burgundy: { fill: '#563A43', rim: '#7C5360', text: '#E2D2B5' },
    gold: { fill: '#94743E', rim: '#C7A66B', text: '#1A1410' },
    teal: { fill: '#263B40', rim: '#4C717A', text: '#E2D2B5' },
  }[color];

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M32 4C37 4 40 7 45 7C49 7 53 11 54 15C55 20 59 23 59 29C59 34 56 38 56 43C56 48 51 52 47 54C43 56 38 60 32 60C27 60 23 56 18 55C13 54 9 50 8 45C7 40 4 36 5 30C6 25 9 21 9 16C9 11 14 8 18 7C23 6 27 4 32 4Z"
        fill={palette.fill}
        stroke={palette.rim}
        strokeWidth="1.5"
      />
      <circle cx="32" cy="32" r="19" fill="none" stroke={palette.rim} strokeWidth="1.2" strokeOpacity="0.7" />
      <text
        x="32"
        y="37"
        textAnchor="middle"
        fill={palette.text}
        fontFamily="Cinzel, Georgia, serif"
        fontSize="16"
        fontWeight="600"
      >
        {initial}
      </text>
    </svg>
  );
};

export const IlluminatedPlate: React.FC<{
  character?: Character;
  creature?: Creature;
  className?: string;
}> = ({ character, creature, className = '' }) => {
  const accent = character?.accentColor || creature?.accentColor || '#B4935B';
  const title = character?.name || creature?.name || '';
  const subtitle = character?.title || creature?.species || '';
  const motif = character?.motif || creature?.motif || 'crescent';

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#231D18] via-[#1A1613] to-[#13100E] border border-[#B4935B]/35 p-6 text-center ${className}`}
    >
      <CornerFlourishes color={accent} />
      {/* Subtle celestial halo */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 42%, ${accent}44 0%, transparent 65%)`,
        }}
      />
      <svg viewBox="0 0 180 180" className="relative z-10 w-36 h-36 md:w-44 md:h-44" fill="none" aria-hidden="true">
        <circle cx="90" cy="90" r="78" stroke={accent} strokeWidth="0.9" strokeOpacity="0.4" />
        <circle cx="90" cy="90" r="68" stroke={accent} strokeWidth="0.75" strokeDasharray="3 4" strokeOpacity="0.55" />
        <path
          d="M90 16L96 34L114 28L104 44L122 54L103 60L109 78L90 66L71 78L77 60L58 54L76 44L66 28L84 34L90 16Z"
          stroke={accent}
          strokeWidth="0.8"
          strokeOpacity="0.28"
        />
        {renderMotifGeometry(motif, accent)}
      </svg>
      <div className="relative z-10 mt-4">
        <p className="font-display text-sm tracking-[0.18em] uppercase text-[#E2D2B5]">
          {title}
        </p>
        <p className="mt-1 text-xs italic text-[#B4935B]">{subtitle}</p>
      </div>
    </div>
  );
};

function renderMotifGeometry(motif: string, accent: string) {
  switch (motif) {
    case 'veil-crown':
      return (
        <g stroke={accent} strokeWidth="1.6">
          <path d="M54 106L62 72L78 86L90 60L102 86L118 72L126 106H54Z" fill={accent} fillOpacity="0.14" />
          <path d="M60 118C76 112 104 112 120 118" strokeOpacity="0.7" />
        </g>
      );
    case 'sun-sword':
      return (
        <g stroke={accent} strokeWidth="1.6">
          <circle cx="90" cy="72" r="18" fill={accent} fillOpacity="0.14" />
          <path d="M90 42V138M72 96H108" />
          <path d="M84 134H96" />
        </g>
      );
    case 'staff-star':
      return (
        <g stroke={accent} strokeWidth="1.6">
          <path d="M90 54V142" />
          <path d="M90 38L95 52L109 57L95 62L90 76L85 62L71 57L85 52L90 38Z" fill={accent} fillOpacity="0.2" />
        </g>
      );
    case 'prism-wing':
    case 'fairy':
      return (
        <g stroke={accent} strokeWidth="1.5">
          <path d="M90 90C68 62 46 66 56 90C46 112 68 118 90 90Z" fill={accent} fillOpacity="0.14" />
          <path d="M90 90C112 62 134 66 124 90C134 112 112 118 90 90Z" fill={accent} fillOpacity="0.14" />
          <circle cx="90" cy="86" r="6" fill={accent} />
        </g>
      );
    case 'silver-fox':
    case 'fox':
      return (
        <g stroke={accent} strokeWidth="1.6">
          <path d="M62 62L74 86L90 78L106 86L118 62L114 98L90 124L66 98L62 62Z" fill={accent} fillOpacity="0.14" />
          <circle cx="80" cy="95" r="2.2" fill={accent} />
          <circle cx="100" cy="95" r="2.2" fill={accent} />
        </g>
      );
    case 'clockwork-owl':
    case 'owl':
      return (
        <g stroke={accent} strokeWidth="1.5">
          <circle cx="78" cy="86" r="11" fill={accent} fillOpacity="0.1" />
          <circle cx="102" cy="86" r="11" fill={accent} fillOpacity="0.1" />
          <circle cx="78" cy="86" r="3" fill={accent} />
          <circle cx="102" cy="86" r="3" fill={accent} />
          <path d="M90 92L85 104L90 110L95 104L90 92Z" fill={accent} fillOpacity="0.3" />
          <path d="M64 68L78 75M116 68L102 75" />
        </g>
      );
    case 'hollow-mask':
      return (
        <g stroke={accent} strokeWidth="1.6">
          <path d="M66 64C66 56 114 56 114 64L110 106C106 124 96 132 90 132C84 132 74 124 70 106L66 64Z" fill={accent} fillOpacity="0.14" />
          <path d="M76 84L84 86L78 92Z" fill={accent} />
          <path d="M104 84L96 86L102 92Z" fill={accent} />
          <path d="M92 60L86 78L94 94L88 116" strokeOpacity="0.65" />
        </g>
      );
    case 'phoenix':
      return (
        <g stroke={accent} strokeWidth="1.6">
          <path d="M90 54C96 68 118 70 122 92C106 88 98 94 90 118C82 94 74 88 58 92C62 70 84 68 90 54Z" fill={accent} fillOpacity="0.18" />
          <path d="M90 44V132" strokeOpacity="0.6" />
        </g>
      );
    case 'unicorn':
    case 'starunicorn':
      return (
        <g stroke={accent} strokeWidth="1.6">
          <path d="M66 116C66 94 76 80 94 76L114 52L100 84C108 94 110 106 106 118" fill={accent} fillOpacity="0.14" />
          <circle cx="94" cy="92" r="2.5" fill={accent} />
        </g>
      );
    case 'emberwolf':
      return (
        <g stroke={accent} strokeWidth="1.6">
          <path d="M64 62L78 82H102L116 62L110 98L90 124L70 98L64 62Z" fill={accent} fillOpacity="0.16" />
          <path d="M78 96L84 98M102 96L96 98" />
        </g>
      );
    case 'moonstag':
      return (
        <g stroke={accent} strokeWidth="1.5">
          <path d="M90 124V88M90 92L74 74M74 74L64 60M74 74L76 56M90 92L106 74M106 74L116 60M106 74L104 56" />
          <circle cx="90" cy="64" r="7" fill={accent} fillOpacity="0.22" />
        </g>
      );
    case 'cloudwhale':
      return (
        <g stroke={accent} strokeWidth="1.5">
          <path d="M48 92C64 72 104 72 124 88C112 104 82 108 58 98L46 108L52 94Z" fill={accent} fillOpacity="0.16" />
          <path d="M64 114C78 110 96 110 114 114" strokeOpacity="0.6" />
        </g>
      );
    case 'elf':
      return (
        <g stroke={accent} strokeWidth="1.5">
          <path d="M70 116C74 74 106 74 110 116" />
          <path d="M90 54V124" />
          <path d="M90 54L104 68L90 82L76 68L90 54Z" fill={accent} fillOpacity="0.2" />
        </g>
      );
    case 'stonegiant':
      return (
        <g stroke={accent} strokeWidth="1.6">
          <path d="M60 120L72 70L90 56L108 70L120 120H60Z" fill={accent} fillOpacity="0.16" />
          <path d="M78 90H102M84 104H96" />
        </g>
      );
    case 'raven':
      return (
        <g stroke={accent} strokeWidth="1.6">
          <path d="M54 96C68 74 86 70 104 76L122 68L108 86C106 104 92 114 72 114L54 96Z" fill={accent} fillOpacity="0.16" />
        </g>
      );
    default:
      return (
        <g stroke={accent} strokeWidth="1.6">
          <path
            d="M102 64C84 66 72 80 74 96C76 110 88 118 102 118C86 122 70 112 66 96C62 80 72 64 88 60C93 58.5 98 60 102 64Z"
            fill={accent}
            fillOpacity="0.2"
          />
          <circle cx="106" cy="84" r="3" fill={accent} />
        </g>
      );
  }
}
