'use client';

import { motion } from 'framer-motion';
import { makeParticles, range } from '@/lib/celebration';

const introStars = makeParticles(12, 4);
const introHearts = makeParticles(6, 8);
const clouds = range(4).map((index) => ({
  id: index,
  top: 10 + index * 17,
  size: 3 + (index % 3) * 0.55,
  delay: index * 3.5,
  duration: 26 + index * 5,
}));

const heroBackground = {
  backgroundImage:
    "linear-gradient(90deg, rgba(255, 229, 241, 0.92) 0%, rgba(255, 229, 241, 0.74) 39%, rgba(255, 214, 232, 0.26) 100%), url('/assets/pink-storybook-universe.png')",
  backgroundPosition: 'center',
  backgroundSize: 'cover',
} satisfies React.CSSProperties;

export default function Hero({
  onStart,
  started,
}: {
  onStart: () => void;
  started?: boolean;
}) {
  if (started) {
    return (
      <div
        className="relative flex min-h-screen items-center justify-center overflow-hidden px-5"
        style={heroBackground}
      >
        <FloatingClouds subtle />

        <motion.div
          className="relative z-10 mx-auto max-w-4xl text-center"
          initial={{ opacity: 0, y: 42 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        >
          <motion.div
            className="mb-5 text-6xl"
            animate={{ y: [0, -12, 0], rotate: [0, 2, -2, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
          >
            🐰
          </motion.div>
          <h1
            className="font-pacifico text-4xl leading-tight md:text-6xl lg:text-7xl"
            style={{ color: '#D4789C', textShadow: '0 18px 50px rgba(212, 120, 156, 0.24)' }}
          >
            Happy Birthday, My Favorite Human 💖
          </h1>
          <p className="font-dancing mt-5 text-xl md:text-3xl" style={{ color: '#7C5266' }}>
            You make every ordinary day magical.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" style={heroBackground}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_28%,rgba(255,255,255,0.86),transparent_32%),linear-gradient(180deg,rgba(255,245,250,0.18),rgba(255,214,232,0.55))]" />

      {introStars.map((star) => (
        <motion.span
          key={`star-${star.id}`}
          className="pointer-events-none absolute text-sm"
          style={{ left: `${star.left}%`, top: `${star.top}%` }}
          animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.25, 0.8] }}
          transition={{ duration: 2.4 + star.duration / 8, repeat: Infinity, delay: star.delay / 2 }}
        >
          ✨
        </motion.span>
      ))}

      <FloatingClouds />

      {introHearts.map((heart) => (
        <motion.span
          key={`heart-${heart.id}`}
          className="pointer-events-none absolute text-2xl"
          style={{ left: `${heart.left}%`, bottom: '-8%' }}
          animate={{ y: [0, -820], x: [0, heart.drift], opacity: [0.95, 0.8, 0], rotate: [0, heart.rotate] }}
          transition={{ duration: 7 + heart.duration / 2, repeat: Infinity, delay: heart.delay }}
        >
          💕
        </motion.span>
      ))}

      <motion.div
        className="relative z-20 flex min-h-screen items-center justify-center px-5 pb-12 pt-20 text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.25 }}
      >
        <div className="max-w-4xl">
          <motion.div
            className="mb-4 inline-flex items-center gap-3 rounded-full border border-white/70 bg-white/45 px-5 py-2 font-nunito text-sm font-bold uppercase text-[#9b6680] shadow-[0_18px_60px_rgba(248,187,208,0.28)] backdrop-blur-xl"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.2, repeat: Infinity }}
          >
            <span>♡</span>
            A Little Pink Universe
            <span>♡</span>
          </motion.div>

          <motion.h1
            className="font-pacifico hero-title text-5xl leading-tight md:text-7xl lg:text-8xl"
            style={{
              color: '#D4789C',
              textShadow: '0 12px 42px rgba(212, 120, 156, 0.35), 0 0 40px rgba(255, 255, 255, 0.75)',
            }}
            animate={{ scale: [1, 1.018, 1] }}
            transition={{ duration: 3.6, repeat: Infinity }}
          >
            Happy Birthday,
            <br />
            My Favorite Human 💖
          </motion.h1>

          <motion.p
            className="font-dancing hero-subtitle mx-auto mt-6 max-w-2xl text-2xl md:text-4xl"
            style={{ color: '#704B61' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 1 }}
          >
            You make every ordinary day magical ✨
          </motion.p>

          <motion.button
            onClick={onStart}
            className="group relative mt-10 overflow-hidden rounded-full border border-white/70 px-9 py-4 font-nunito text-base font-extrabold text-white shadow-[0_16px_45px_rgba(212,120,156,0.36)] outline-none md:px-11 md:text-lg"
            style={{ background: 'linear-gradient(135deg, #F8BBD0, #E8A0BF 52%, #D4789C)' }}
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.96 }}
          >
            <span className="absolute inset-0 -translate-x-full bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.42),transparent)] transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative">✨ Open Your Birthday Surprise ✨</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

function FloatingClouds({ subtle = false }: { subtle?: boolean }) {
  return (
    <>
      {clouds.map((cloud) => (
        <motion.span
          key={cloud.id}
          className="pointer-events-none absolute select-none"
          style={{ top: `${cloud.top}%`, fontSize: `${cloud.size}rem`, opacity: subtle ? 0.38 : 0.72 }}
          animate={{ x: ['-12vw', '112vw'] }}
          transition={{ duration: cloud.duration, repeat: Infinity, ease: 'linear', delay: cloud.delay }}
        >
          ☁️
        </motion.span>
      ))}
    </>
  );
}
