'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { makeParticles, palette } from '@/lib/celebration';

const stars = makeParticles(36, 130).map((star) => ({
  ...star,
  top: star.top * 0.72,
}));

const fireflies = makeParticles(18, 140);
const fireworks = makeParticles(42, 150).map((firework, index) => ({
  ...firework,
  color: palette[index % palette.length],
  x: (firework.left - 50) * 9,
  y: -(130 + firework.top * 4),
}));

export default function SurpriseEnding() {
  const [triggered, setTriggered] = useState(false);
  const [showFinal, setShowFinal] = useState(false);
  const [showHeart, setShowHeart] = useState(false);

  useEffect(() => {
    if (!triggered) return undefined;

    const finalTimer = setTimeout(() => setShowFinal(true), 1700);
    const heartTimer = setTimeout(() => setShowHeart(true), 3500);

    return () => {
      clearTimeout(finalTimer);
      clearTimeout(heartTimer);
    };
  }, [triggered]);

  useEffect(() => {
    if (!showHeart) return;

    void import('canvas-confetti').then(({ default: confetti }) => {
      confetti({
        particleCount: 150,
        spread: 105,
        startVelocity: 42,
        scalar: 0.9,
        colors: ['#FFD6E8', '#F8BBD0', '#EBD7FF', '#FFDCC8', '#FFDFA6'],
        origin: { y: 0.65 },
      });
    });
  }, [showHeart]);

  if (!triggered) {
    return (
      <div className="px-4 py-24 md:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-pacifico mb-7 text-4xl md:text-5xl" style={{ color: '#D4789C' }}>
            One Last Surprise ✨
          </h2>
          <motion.button
            type="button"
            onClick={() => setTriggered(true)}
            className="rounded-full border border-white/70 px-9 py-4 font-nunito text-lg font-extrabold text-white shadow-[0_18px_48px_rgba(212,120,156,0.32)]"
            style={{ background: 'linear-gradient(135deg, #F8BBD0, #D4789C)' }}
            whileHover={{ scale: 1.07, y: -2 }}
            whileTap={{ scale: 0.96 }}
            animate={{ boxShadow: ['0 14px 32px rgba(248,187,208,0.34)', '0 18px 56px rgba(248,187,208,0.68)', '0 14px 32px rgba(248,187,208,0.34)'] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            ✨ Reveal the Surprise ✨
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5"
      initial={{ background: 'linear-gradient(180deg, #FFE5F1, #FFD6E8)' }}
      animate={{ background: 'linear-gradient(180deg, #0A0A2E, #1A1A4E 54%, #2D1B69)' }}
      transition={{ duration: 3 }}
    >
      {stars.map((star) => (
        <motion.span
          key={`star-${star.id}`}
          className="absolute text-xs"
          style={{ left: `${star.left}%`, top: `${star.top}%` }}
          animate={{ opacity: [0.18, 1, 0.18], scale: [0.75, 1.24, 0.75] }}
          transition={{ duration: 2.1 + star.duration / 6, repeat: Infinity, delay: star.delay / 2 }}
        >
          ⭐
        </motion.span>
      ))}

      {fireflies.map((firefly) => (
        <motion.span
          key={`firefly-${firefly.id}`}
          className="absolute h-2 w-2 rounded-full"
          style={{
            left: `${firefly.left}%`,
            top: `${firefly.top}%`,
            background: 'radial-gradient(circle, rgba(255,255,202,0.95), rgba(255,255,202,0))',
            boxShadow: '0 0 14px rgba(255,255,202,0.72)',
          }}
          animate={{ opacity: [0.12, 0.9, 0.12], x: [0, firefly.drift / 4, -firefly.drift / 5, 0], y: [0, -16, 10, 0] }}
          transition={{ duration: 4 + firefly.duration / 2, repeat: Infinity, delay: firefly.delay / 2 }}
        />
      ))}

      <motion.div
        className="absolute right-8 top-10 h-20 w-20 rounded-full md:right-16 md:top-14 md:h-24 md:w-24"
        style={{ background: 'radial-gradient(circle, #FFFDE7, #FFF9C4)' }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: 1,
          scale: 1,
          boxShadow: ['0 0 40px rgba(255,255,200,0.34)', '0 0 84px rgba(255,255,200,0.54)', '0 0 40px rgba(255,255,200,0.34)'],
        }}
        transition={{ duration: 2, delay: 0.8, boxShadow: { duration: 3, repeat: Infinity, delay: 2 } }}
      />

      {showFinal && (
        <motion.div
          className="relative z-10 max-w-3xl text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.35 }}
        >
          <motion.p
            className="font-dancing mb-8 text-3xl leading-relaxed md:text-5xl"
            style={{ color: '#FFD6E8', textShadow: '0 0 24px rgba(255,214,232,0.5)' }}
          >
            No matter where life takes us...
            <br />
            I&apos;ll always be grateful that I met you.
          </motion.p>

          {showHeart && (
            <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1, type: 'spring' }}>
              <motion.div
                className="inline-block text-8xl md:text-9xl"
                animate={{
                  scale: [1, 1.12, 1],
                  filter: [
                    'drop-shadow(0 0 20px rgba(255,105,180,0.55))',
                    'drop-shadow(0 0 66px rgba(255,105,180,0.86))',
                    'drop-shadow(0 0 20px rgba(255,105,180,0.55))',
                  ],
                }}
                transition={{ duration: 2.1, repeat: Infinity }}
              >
                💖
              </motion.div>

              <motion.div className="mt-6 text-5xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
                <motion.span className="inline-block" animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                  🐰
                </motion.span>
                <motion.span className="inline-block" animate={{ rotate: [0, -5, 5, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.35 }}>
                  🧸
                </motion.span>
              </motion.div>

              <motion.p className="font-pacifico mt-6 text-2xl" style={{ color: '#F8BBD0' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
                Forever and always 💕
              </motion.p>
            </motion.div>
          )}

          {showHeart &&
            fireworks.map((firework) => (
              <motion.span
                key={firework.id}
                className="absolute left-1/2 top-1/2 h-3 w-3 rounded-full"
                style={{ background: firework.color }}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                animate={{ x: firework.x, y: firework.y, scale: [0, 1, 0], opacity: [1, 1, 0] }}
                transition={{ duration: 2, delay: 0.6 + firework.delay / 6, ease: 'easeOut' }}
              />
            ))}
        </motion.div>
      )}
    </motion.div>
  );
}
