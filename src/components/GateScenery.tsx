import React from 'react';
import { motion } from 'motion/react';
import { useMotionReduced } from '../lib/motion';

/** Décor de l'écran d'entrée, composé avec les illustrations du projet. */

// Lucioles placées à la main (en % de l'écran) pour rester loin du texte.
const FIREFLIES = [
  [8, 18], [88, 12], [15, 42], [92, 38], [6, 63], [84, 58], [24, 8],
  [72, 24], [30, 76], [68, 80], [95, 72], [12, 84], [50, 5], [78, 90],
];

const HEROES = [
  { src: '/art/knight.png', pos: 'left-[1%] bottom-[5vh]', size: 'h-[14vh]', flip: false },
  { src: '/art/elf.png', pos: 'left-[20%] bottom-[1vh]', size: 'h-[11vh]', flip: false },
  { src: '/art/fox.png', pos: 'right-[21%] bottom-[1vh]', size: 'h-[8vh]', flip: true },
  { src: '/art/wizard.png', pos: 'right-[1%] bottom-[5vh]', size: 'h-[14vh]', flip: true },
];

export default function GateScenery({ entering }: { entering: boolean }) {
  const still = useMotionReduced();

  return (
    <motion.div
      className="absolute inset-0 overflow-hidden bg-[#1e1b4b]"
      aria-hidden="true"
      animate={{ scale: entering ? 1.6 : 1 }}
      transition={{ duration: 1.3, ease: 'easeIn' }}
    >
      {/* La forêt des dragons, qui défile très lentement */}
      <motion.div
        className="absolute inset-0 bg-cover blur-[1px]"
        style={{ backgroundImage: "url('/art/dragon-forest.webp')" }}
        initial={{ backgroundPosition: '40% 50%' }}
        animate={still ? undefined : { backgroundPosition: ['40% 50%', '62% 50%', '40% 50%'] }}
        transition={{ duration: 60, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,transparent_15%,rgba(10,6,30,0.78)_85%)]" />
      <div className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-[#0b0720]/90 to-transparent" />

      {/* Un dragon traverse le ciel */}
      {!still && (
        <motion.img
          src="/art/dragon-hero.png"
          alt=""
          className="absolute top-[3%] left-0 w-24 sm:w-36"
          initial={{ x: '-40vw' }}
          animate={{ x: ['-40vw', '120vw'], y: [0, -14, 10, -8, 0] }}
          transition={{ duration: 14, repeat: Infinity, repeatDelay: 3, ease: 'linear' }}
        />
      )}

      {/* Le sol moussu et les aventuriers prêts à partir */}
      <div
        className="absolute inset-x-0 bottom-0 h-[13vh] bg-repeat-x bg-bottom"
        style={{
          backgroundImage: "url('/art/forest-near.webp')",
          backgroundSize: 'auto 100%',
          maskImage: 'linear-gradient(to bottom, transparent, black 45%)',
        }}
      />
      {HEROES.map((hero, i) => (
        <motion.div
          key={hero.src}
          className={`absolute ${hero.pos}`}
          animate={still ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 2.4, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img
            src={hero.src}
            alt=""
            className={`${hero.size} w-auto drop-shadow-[0_6px_8px_rgba(0,0,0,0.7)] ${hero.flip ? '-scale-x-100' : ''}`}
          />
        </motion.div>
      ))}

      {FIREFLIES.map(([x, y], i) => (
        <motion.span
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-amber-200 shadow-[0_0_10px_3px_rgba(253,230,138,0.8)]"
          style={{ left: `${x}%`, top: `${y}%` }}
          animate={still ? undefined : { y: [0, -18, 0], x: [0, i % 2 ? 9 : -9, 0], opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 3 + (i % 4), delay: i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </motion.div>
  );
}
