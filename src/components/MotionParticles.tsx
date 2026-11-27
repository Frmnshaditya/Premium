import React from 'react';
import { motion } from 'motion/react';

/**
 * Continuous drifting golden bokeh & autumn petals matching 00:08 - 00:15 & 00:44 - 00:46.
 */
const PETALS = [
  { id: 1, left: '14%', delay: 0.2, duration: 7.5, size: 7, driftX: 28 },
  { id: 2, left: '32%', delay: 1.4, duration: 8.8, size: 5, driftX: -22 },
  { id: 3, left: '54%', delay: 0.8, duration: 6.9, size: 8, driftX: 18 },
  { id: 4, left: '72%', delay: 2.1, duration: 8.2, size: 6, driftX: -30 },
  { id: 5, left: '86%', delay: 1.1, duration: 7.8, size: 5, driftX: -16 },
  { id: 6, left: '24%', delay: 3.0, duration: 9.0, size: 6, driftX: 24 },
];

export const GoldenPetalsOverlay: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
  >
    {PETALS.map((petal) => (
      <motion.span
        key={petal.id}
        initial={{ y: -20, x: 0, opacity: 0, rotate: 0 }}
        animate={{
          y: ['0%', '115%'],
          x: [0, petal.driftX, -petal.driftX * 0.5],
          opacity: [0, 0.85, 0.75, 0],
          rotate: [0, 140, 280],
        }}
        transition={{
          duration: petal.duration,
          delay: petal.delay,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          left: petal.left,
          width: petal.size,
          height: petal.size * 1.4,
        }}
        className="absolute top-0 rounded-full bg-gradient-to-br from-[#F4D993] to-[#C88E46] shadow-[0_0_8px_rgba(244,217,147,0.65)]"
      />
    ))}
  </div>
);

/**
 * Timed swirling maroon & golden leaves burst occurring at 00:08 - 00:13 in the reference video.
 */
const SWIRL_LEAVES = [
  { id: 'sl-1', startX: '-15%', endX: '115%', top: '62%', delay: 7.8, dur: 3.2, color: '#7A232B' },
  { id: 'sl-2', startX: '110%', endX: '-15%', top: '68%', delay: 8.2, dur: 3.4, color: '#C89242' },
  { id: 'sl-3', startX: '-10%', endX: '110%', top: '74%', delay: 8.8, dur: 3.0, color: '#5E1A20' },
  { id: 'sl-4', startX: '115%', endX: '-10%', top: '56%', delay: 9.2, dur: 3.1, color: '#E0B462' },
  { id: 'sl-5', startX: '-12%', endX: '112%', top: '80%', delay: 9.8, dur: 2.9, color: '#8A2B34' },
];

export const SwirlingLeavesBurst: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
  >
    {SWIRL_LEAVES.map((leaf) => (
      <motion.div
        key={leaf.id}
        style={{ top: leaf.top }}
        initial={{ x: leaf.startX, y: 20, opacity: 0, rotate: 0, scale: 0.7 }}
        animate={{
          x: leaf.endX,
          y: [20, -32, 10, -24],
          opacity: [0, 0.95, 0.9, 0],
          rotate: [0, 180, 360],
          scale: [0.7, 1.1, 0.95],
        }}
        transition={{
          duration: leaf.dur,
          delay: leaf.delay,
          ease: 'easeInOut',
        }}
        className="absolute left-0"
      >
        <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
          <path d="M1 5C4 1 11 1 15 5C11 9 4 9 1 5Z" fill={leaf.color} />
        </svg>
      </motion.div>
    ))}
  </div>
);

/**
 * Animated small bird silhouettes gliding across the sky (00:01 - 00:10).
 */
export const FlyingBirdsLayer: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const birds = [
    { id: 'b1', top: '20%', delay: 1.0, dur: 8.5, yEnd: -28 },
    { id: 'b2', top: '26%', delay: 2.2, dur: 9.5, yEnd: -18 },
    { id: 'b3', top: '16%', delay: 3.6, dur: 8.8, yEnd: -22 },
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 h-1/2 overflow-hidden ${className}`}
    >
      {birds.map((bird) => (
        <motion.svg
          key={bird.id}
          viewBox="0 0 24 12"
          fill="none"
          style={{ top: bird.top }}
          initial={{ x: '-10%', y: 12, opacity: 0 }}
          animate={{
            x: '115%',
            y: [12, bird.yEnd, 4],
            opacity: [0, 0.7, 0.7, 0],
          }}
          transition={{
            duration: bird.dur,
            delay: bird.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute left-0 w-4 h-2.5 text-[#4A1A20]/70"
        >
          <path
            d="M1 8C4.5 3 8.5 3 12 7C15.5 3 19.5 3 23 8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      ))}
    </div>
  );
};

/**
 * Burgundy & cream rose corner cluster blooming at 00:15.5 - 00:17.0.
 */
export const RoseClusterCornerSvg: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => (
  <svg
    viewBox="0 0 110 90"
    fill="none"
    aria-hidden="true"
    className={`${flip ? '-scale-x-100' : ''} ${className}`}
  >
    <path d="M12 78C26 52 52 38 78 44" stroke="#4D5A36" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="48" cy="40" rx="12" ry="6" transform="rotate(-25 48 40)" fill="#627244" />
    <ellipse cx="76" cy="54" rx="11" ry="5" transform="rotate(15 76 54)" fill="#505F37" />
    {/* Deep burgundy roses */}
    <circle cx="28" cy="66" r="18" fill="#5A151D" />
    <circle cx="28" cy="66" r="12" fill="#7B1F2A" />
    <circle cx="28" cy="66" r="5.5" fill="#9E313D" />
    <circle cx="54" cy="70" r="14" fill="#6D1922" />
    <circle cx="54" cy="70" r="8" fill="#8C2632" />
    {/* Soft cream/blush accent blossoms */}
    <circle cx="16" cy="46" r="10" fill="#DFC1BA" />
    <circle cx="16" cy="46" r="4" fill="#FAF5EC" />
    <circle cx="72" cy="76" r="9" fill="#E6CE9A" />
  </svg>
);
