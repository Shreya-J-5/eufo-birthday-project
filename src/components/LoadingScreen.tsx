'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { makeParticles, palette } from '@/lib/celebration';

const confettiPieces = makeParticles(54, 14).map((piece, index) => ({
  ...piece,
  color: palette[index % palette.length],
  x: (piece.left - 50) * 9,
  y: -(180 + piece.top * 5),
}));

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 1200),
      setTimeout(() => setPhase(2), 2450),
      setTimeout(() => {
        setPhase(3);
        onComplete();
      }, 4200),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const message = useMemo(() => {
    if (phase === 0) return 'Unwrapping your surprise...';
    if (phase === 1) return 'Untying the ribbon...';
    return 'Surprise! 🎉';
  }, [phase]);

  return (
    <AnimatePresence>
      {phase < 3 && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden px-5"
          style={{ background: 'linear-gradient(135deg, #FFE5F1, #FFD6E8 42%, #EBD7FF)' }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.85 }}
        >
          <motion.div
            className="absolute inset-x-0 top-1/2 h-32 -translate-y-1/2 bg-white/30 blur-3xl"
            animate={{ opacity: [0.35, 0.75, 0.35] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          />

          <div className="relative text-center">
            <motion.div
              className="relative text-[8rem] leading-none drop-shadow-[0_20px_45px_rgba(212,120,156,0.28)] md:text-[10rem]"
              animate={phase === 0 ? { rotate: [-4, 4, -5, 5, 0], x: [-4, 4, -3, 3, 0] } : { scale: phase === 2 ? [1, 1.18, 1] : 1 }}
              transition={{ duration: phase === 0 ? 0.55 : 0.8, repeat: phase === 0 ? Infinity : 0 }}
            >
              {phase < 2 ? '🎁' : '🎉'}
            </motion.div>

            {phase === 1 && (
              <motion.div
                className="absolute left-1/2 top-5 -translate-x-1/2 text-5xl"
                initial={{ y: 0, opacity: 1, rotate: 0 }}
                animate={{ y: -80, opacity: 0, rotate: 35, scale: 1.45 }}
                transition={{ duration: 1.35, ease: 'easeOut' }}
              >
                🎀
              </motion.div>
            )}

            {phase === 2 &&
              confettiPieces.map((piece) => (
                <motion.span
                  key={piece.id}
                  className="absolute left-1/2 top-1/2 rounded-[3px]"
                  style={{ width: piece.size, height: piece.size * 0.7, background: piece.color }}
                  initial={{ x: 0, y: 0, scale: 0, rotate: 0 }}
                  animate={{ x: piece.x, y: piece.y, scale: 1, rotate: piece.rotate }}
                  transition={{ duration: 1.45, delay: piece.delay / 10, ease: 'easeOut' }}
                />
              ))}

            <motion.p
              className="font-dancing mt-8 text-2xl md:text-3xl"
              style={{ color: '#D4789C' }}
              animate={{ opacity: [0.58, 1, 0.58] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            >
              {message}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
