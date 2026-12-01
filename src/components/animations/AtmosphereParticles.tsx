import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
}

const PARTICLES: ParticleSpec[] = [
  { id: 1, left: '8%', top: '72%', size: 3, duration: 9, delay: 0, driftX: 16 },
  { id: 2, left: '18%', top: '85%', size: 2, duration: 11, delay: 1.5, driftX: -12 },
  { id: 3, left: '27%', top: '62%', size: 4, duration: 13, delay: 0.7, driftX: 22 },
  { id: 4, left: '36%', top: '78%', size: 2, duration: 10, delay: 2.3, driftX: -18 },
  { id: 5, left: '46%', top: '90%', size: 3, duration: 12, delay: 0.2, driftX: 14 },
  { id: 6, left: '54%', top: '68%', size: 3, duration: 9.5, delay: 3.1, driftX: -15 },
  { id: 7, left: '63%', top: '82%', size: 2, duration: 11.5, delay: 1.1, driftX: 19 },
  { id: 8, left: '72%', top: '74%', size: 4, duration: 13.5, delay: 2.6, driftX: -20 },
  { id: 9, left: '81%', top: '88%', size: 2, duration: 10.5, delay: 0.4, driftX: 12 },
  { id: 10, left: '91%', top: '66%', size: 3, duration: 12.2, delay: 1.8, driftX: -14 },
  { id: 11, left: '14%', top: '42%', size: 2, duration: 14, delay: 2.0, driftX: 10 },
  { id: 12, left: '84%', top: '38%', size: 3, duration: 12.5, delay: 0.9, driftX: -16 },
];

export const AtmosphereParticles: React.FC<{ density?: 'light' | 'rich' }> = ({
  density = 'rich',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const list = density === 'light' ? PARTICLES.slice(0, 6) : PARTICLES;

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {list.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-[#E6C98F]"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            boxShadow: '0 0 8px rgba(212, 168, 87, 0.75)',
          }}
          initial={{ opacity: 0, y: 0, x: 0 }}
          animate={{
            opacity: [0, 0.75, 0.35, 0.85, 0],
            y: [-10, -110, -210],
            x: [0, p.driftX, p.driftX * 0.4],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

export const SoaringDragons: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.svg
        viewBox="0 0 120 48"
        className="absolute top-[16%] w-24 md:w-32 text-[#1A1412]/80 drop-shadow-[0_2px_8px_rgba(180,147,91,0.35)]"
        initial={{ x: '-12vw', y: 12, opacity: 0.7 }}
        animate={
          prefersReducedMotion
            ? { x: '68vw', y: 0, opacity: 0.85 }
            : {
                x: ['-10vw', '108vw'],
                y: [16, -22, 8, -14],
                opacity: [0, 0.88, 0.9, 0],
              }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.1 }
            : { duration: 34, repeat: Infinity, ease: 'linear' }
        }
      >
        <path
          fill="currentColor"
          d="M58 23c7-3 18-12 31-14-7 6-11 11-12 15 11 1 20 5 30 3-10 6-22 7-33 4-3 3-9 5-17 4-9 5-22 10-37 7 11-3 19-8 23-13-11-3-22-9-31-16 14 4 27 7 38 11 3-3 5-5 8-1z"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 120 48"
        className="absolute top-[25%] w-16 md:w-20 text-[#2B201B]/65"
        initial={{ x: '105vw', y: 0, opacity: 0.5 }}
        animate={
          prefersReducedMotion
            ? { x: '28vw', y: 0, opacity: 0.65 }
            : {
                x: ['108vw', '-14vw'],
                y: [-8, 18, -6],
                opacity: [0, 0.7, 0.7, 0],
              }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.1 }
            : { duration: 42, delay: 6, repeat: Infinity, ease: 'linear' }
        }
      >
        <g transform="scale(-1, 1) translate(-120, 0)">
          <path
            fill="currentColor"
            d="M58 23c7-3 18-12 31-14-7 6-11 11-12 15 11 1 20 5 30 3-10 6-22 7-33 4-3 3-9 5-17 4-9 5-22 10-37 7 11-3 19-8 23-13-11-3-22-9-31-16 14 4 27 7 38 11 3-3 5-5 8-1z"
          />
        </g>
      </motion.svg>
    </div>
  );
};
