import React from 'react';
import { motion } from 'motion/react';

/** Étoiles, étincelles et lucioles qui jaillissent du portail. */

const COLORS = ['#fde68a', '#67e8f9', '#f0abfc', '#ffffff'];

// L'angle d'or répartit les particules tout autour sans former de motif visible.
const SPARKS = Array.from({ length: 44 }, (_, i) => {
  const angle = (i * 137.5 * Math.PI) / 180;
  // Distance en % de la largeur du portail (50 % = le bord extérieur de l'arche).
  const reach = 52 + ((i * 17) % 28);
  return {
    x: 50 + Math.cos(angle) * reach,
    y: 50 + Math.sin(angle) * reach,
    shape: i % 3, // 0 : étoile, 1 : éclat à quatre branches, 2 : poussière
    size: 8 + ((i * 7) % 13),
    color: COLORS[i % COLORS.length],
    duration: 2.4 + ((i * 5) % 17) / 10,
    delay: ((i * 29) % 44) / 12,
  };
});

const PATHS = [
  'M12 1l3.2 7 7.6.8-5.7 5.1 1.6 7.5L12 17.600 5.3 21.400l1.6-7.5L1.200 8.800l7.600-.8z',
  'M12 0c1 7.500 4.500 11 12 12-7.500 1-11 4.500-12 12-1-7.500-4.500-11-12-12 7.500-1 11-4.500 12-12z',
];

export default function PortalSparks() {
  return (
    <span className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {SPARKS.map((s, i) => (
        <motion.span
          key={i}
          className="absolute block -translate-x-1/2 -translate-y-1/2"
          style={{
            width: s.shape === 2 ? s.size / 2.5 : s.size,
            height: s.shape === 2 ? s.size / 2.5 : s.size,
            color: s.color,
            filter: `drop-shadow(0 0 5px ${s.color})`,
          }}
          initial={{ left: '50%', top: '50%', opacity: 0, scale: 0.2 }}
          animate={{
            left: ['50%', `${s.x}%`],
            top: ['50%', `${s.y}%`],
            opacity: [0, 1, 1, 0],
            scale: [0.2, 1, 1.15, 0.5],
            rotate: [0, i % 2 ? 180 : -180],
          }}
          transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: 'easeOut' }}
        >
          {s.shape === 2 ? (
            <span className="block w-full h-full rounded-full bg-current" />
          ) : (
            <svg viewBox="0 0 24 24" className="w-full h-full" fill="currentColor">
              <path d={PATHS[s.shape]} />
            </svg>
          )}
        </motion.span>
      ))}

      {/* De temps en temps, une luciole sort du portail */}
      {[
        { x: '-6%', y: '12%', delay: 1.5, flip: true },
        { x: '106%', y: '74%', delay: 5, flip: false },
      ].map((f) => (
        <motion.span
          key={f.x}
          className="absolute block w-[16%] -translate-x-1/2 -translate-y-1/2"
          initial={{ left: '50%', top: '50%', opacity: 0, scale: 0.1 }}
          animate={{ left: ['50%', f.x], top: ['50%', f.y], opacity: [0, 1, 1, 0], scale: [0.1, 1, 1, 0.8] }}
          transition={{ duration: 4.5, delay: f.delay, repeat: Infinity, repeatDelay: 2.5, ease: 'easeOut' }}
        >
          <img src="/art/firefly.png" alt="" className={`w-full ${f.flip ? '-scale-x-100' : ''}`} />
        </motion.span>
      ))}
    </span>
  );
}
