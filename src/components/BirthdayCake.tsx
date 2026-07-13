'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { makeParticles, palette } from '@/lib/celebration';

const celebrationBits = makeParticles(58, 52).map((piece, index) => ({
  ...piece,
  color: palette[index % palette.length],
  x: (piece.left - 50) * 8,
  y: -(130 + piece.top * 4.6),
}));

export default function BirthdayCake() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);

  const blowCandles = () => {
    setCandlesLit(false);
    setShowCelebration(true);

    void import('canvas-confetti').then(({ default: confetti }) => {
      confetti({
        particleCount: 120,
        spread: 82,
        startVelocity: 38,
        scalar: 0.95,
        colors: ['#FFD6E8', '#F8BBD0', '#EBD7FF', '#FFDCC8', '#E8A0BF', '#FFDFA6'],
        origin: { y: 0.62 },
      });
    });
  };

  return (
    <div className="relative overflow-hidden px-4 py-24 md:px-8">
      <motion.div
        className="mx-auto mb-14 max-w-2xl text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="font-pacifico text-4xl md:text-5xl" style={{ color: '#D4789C' }}>
          Make A Wish! 🎂
        </h2>
        <p className="font-dancing mt-4 text-xl md:text-2xl" style={{ color: '#7C5266' }}>
          Close your eyes and blow the candles.
        </p>
      </motion.div>

      <div className="relative mx-auto max-w-xl">
        <motion.div
          className="relative flex flex-col items-center"
          initial={{ scale: 0.86, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.75, type: 'spring' }}
          viewport={{ once: true }}
          style={{ perspective: 900 }}
        >
          <div className="relative z-10 mb-1 flex gap-4">
            {['#F8BBD0', '#EBD7FF', '#FFDCC8', '#FFD6E8', '#E8A0BF'].map((color, index) => (
              <div key={color} className="flex flex-col items-center">
                <AnimatePresence>
                  {candlesLit && (
                    <motion.span
                      className="text-lg"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: [1, 0.78, 1], scale: [1, 1.18, 0.94, 1.08, 1] }}
                      exit={{ opacity: 0, y: -8, scale: 0.2 }}
                      transition={{ duration: 0.55, repeat: Infinity, delay: index * 0.08 }}
                    >
                      🔥
                    </motion.span>
                  )}
                </AnimatePresence>
                <div className="h-11 w-2 rounded-full shadow-inner" style={{ background: color }} />
              </div>
            ))}
          </div>

          <motion.div
            className="cake-3d relative"
            animate={{ rotateY: [-2, 2, -2], y: [0, -4, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <CakeLayer width={220} height={62} top colorA="#F8BBD0" colorB="#FFD6E8" decor="🍓" />
            <div className="relative mx-auto -mt-1 h-5 w-60 rounded-b-xl bg-white shadow-[0_8px_18px_rgba(212,120,156,0.13)]">
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <span
                  key={index}
                  className="absolute top-3 h-7 w-4 rounded-b-full bg-white"
                  style={{ left: `${12 + index * 15}%` }}
                />
              ))}
            </div>
            <CakeLayer width={260} height={64} colorA="#EBD7FF" colorB="#FFE5F1" decor="⭐" />
            <CakeLayer width={306} height={76} bottom colorA="#FFDCC8" colorB="#FFE5F1" decor="🌸" />
            <div className="mx-auto mt-2 h-7 w-80 rounded-full bg-white/90 shadow-[0_16px_34px_rgba(90,61,92,0.12)]" />
          </motion.div>

          {candlesLit && (
            <motion.div
              className="absolute top-2 h-44 w-44 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(255, 205, 108, 0.34), transparent 67%)' }}
              animate={{ opacity: [0.55, 1, 0.55], scale: [0.92, 1.08, 0.92] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </motion.div>

        {candlesLit ? (
          <motion.div className="mt-10 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <motion.button
              type="button"
              onClick={blowCandles}
              className="rounded-full border border-white/70 px-8 py-3 font-nunito text-lg font-extrabold text-white shadow-[0_14px_34px_rgba(212,120,156,0.28)]"
              style={{ background: 'linear-gradient(135deg, #F8BBD0, #E8A0BF)' }}
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              🌬️ Blow the Candles
            </motion.button>
          </motion.div>
        ) : (
          <motion.p
            className="font-dancing mt-10 text-center text-2xl"
            style={{ color: '#D4789C' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Your wish is already on its way 🌟
          </motion.p>
        )}

        <AnimatePresence>
          {showCelebration && (
            <motion.div className="pointer-events-none absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {celebrationBits.map((bit) => (
                <motion.span
                  key={bit.id}
                  className="absolute left-1/2 top-1/2 rounded-[3px]"
                  style={{ width: bit.size * 0.7, height: bit.size * 0.45, background: bit.color }}
                  initial={{ x: 0, y: 0, rotate: 0, scale: 0 }}
                  animate={{ x: bit.x, y: bit.y, rotate: bit.rotate, scale: [0, 1, 0.85] }}
                  transition={{ duration: 1.9, delay: bit.delay / 12, ease: 'easeOut' }}
                />
              ))}
              <motion.div
                className="absolute inset-x-0 top-20 flex justify-center gap-4 text-5xl"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.35, type: 'spring' }}
              >
                <motion.span animate={{ y: [0, -10, 0], rotate: [0, 8, -8, 0] }} transition={{ duration: 1, repeat: Infinity }}>
                  🧸
                </motion.span>
                <motion.span animate={{ y: [0, -14, 0] }} transition={{ duration: 0.9, repeat: Infinity, delay: 0.15 }}>
                  🎉
                </motion.span>
                <motion.span animate={{ y: [0, -10, 0], rotate: [0, -8, 8, 0] }} transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}>
                  🧸
                </motion.span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function CakeLayer({
  width,
  height,
  colorA,
  colorB,
  decor,
  top = false,
  bottom = false,
}: {
  width: number;
  height: number;
  colorA: string;
  colorB: string;
  decor: string;
  top?: boolean;
  bottom?: boolean;
}) {
  return (
    <div
      className={`relative mx-auto grid place-items-center overflow-hidden ${top ? 'rounded-t-[2rem]' : ''} ${bottom ? 'rounded-b-[2rem]' : ''}`}
      style={{
        width,
        height,
        background: `linear-gradient(180deg, ${colorA}, ${colorB})`,
        boxShadow: 'inset 0 8px 16px rgba(255,255,255,0.32), 0 10px 26px rgba(212,120,156,0.16)',
      }}
    >
      <span className="absolute left-5 top-4 text-sm">{decor}</span>
      <span className="absolute right-5 top-4 text-sm">{decor}</span>
      {bottom && (
        <span className="font-dancing text-base font-bold" style={{ color: '#D4789C' }}>
          Happy Birthday!
        </span>
      )}
    </div>
  );
}
