'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const gifts = [
  {
    emoji: '🎁',
    color: '#FFD6E8',
    label: 'Memory Box',
    content:
      'A tiny box filled with every late-night talk, every inside joke, and every moment that made me think: yes, this person is family.',
  },
  {
    emoji: '🎀',
    color: '#EBD7FF',
    label: 'Funny Message',
    content:
      'You officially owe me 847 hugs, 312 dessert dates, and one dramatic entrance whenever I need cheering up. Payment due immediately.',
  },
  {
    emoji: '💝',
    color: '#FFDCC8',
    label: 'Secret Letter',
    content:
      'If you could see yourself through my eyes for one minute, you would finally understand why everyone who loves you feels so lucky.',
  },
  {
    emoji: '🎵',
    color: '#FFE5F1',
    label: 'Playlist Note',
    content:
      'This one unlocks a mental playlist: soft songs, birthday sparkle, and the exact background music for two best friends being iconic.',
  },
  {
    emoji: '🎫',
    color: '#F8BBD0',
    label: 'Friendship Coupon',
    content:
      'Good for unlimited hugs, snack runs, emergency pep talks, and one "I am on my way" text. Never expires. Cannot be revoked.',
  },
  {
    emoji: '⭐',
    color: '#DDF6F0',
    label: 'Star Wish',
    content:
      'I am sending a wish into the universe for your happiest, gentlest, most dazzling year yet. You deserve every bit of it.',
  },
];

export default function GiftSection() {
  const [openedGifts, setOpenedGifts] = useState<Set<number>>(new Set());
  const [activeGift, setActiveGift] = useState<number | null>(null);

  const allOpened = openedGifts.size === gifts.length;
  const progress = useMemo(() => Math.round((openedGifts.size / gifts.length) * 100), [openedGifts.size]);

  const openGift = (index: number) => {
    setOpenedGifts((prev) => new Set(prev).add(index));
    setActiveGift(index);

    void import('canvas-confetti').then(({ default: confetti }) => {
      confetti({
        particleCount: 46,
        spread: 58,
        scalar: 0.72,
        colors: ['#FFD6E8', '#F8BBD0', '#EBD7FF', '#FFDCC8', '#E8A0BF'],
        origin: { y: 0.75 },
      });
    });
  };

  return (
    <div className="px-4 py-24 md:px-8">
      <motion.div
        className="mx-auto mb-14 max-w-2xl text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="font-pacifico text-4xl md:text-5xl" style={{ color: '#D4789C' }}>
          Gifts For You 🎁
        </h2>
        <p className="font-dancing mt-4 text-xl md:text-2xl" style={{ color: '#7C5266' }}>
          Six tiny surprises, each wrapped with too much affection.
        </p>
      </motion.div>

      <div className="mx-auto mb-8 max-w-xl">
        <div className="glass h-3 overflow-hidden rounded-full">
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #F8BBD0, #E8A0BF, #FFDFA6)' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </div>
        <p className="font-nunito mt-2 text-center text-sm font-bold" style={{ color: '#8B5A6B' }}>
          {openedGifts.size} of {gifts.length} unwrapped
        </p>
      </div>

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {gifts.map((gift, index) => {
          const isOpened = openedGifts.has(index);

          return (
            <motion.button
              key={gift.label}
              type="button"
              className="group relative min-h-52 cursor-pointer overflow-hidden rounded-[1.2rem] border border-white/70 p-0 text-center shadow-[0_16px_42px_rgba(248,187,208,0.22)] outline-none focus-visible:ring-2 focus-visible:ring-[#D4789C]"
              style={{ background: `linear-gradient(135deg, ${gift.color}, rgba(255,255,255,0.86))` }}
              initial={{ opacity: 0, scale: 0.88, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              viewport={{ once: true }}
              onClick={() => openGift(index)}
              whileHover={{ y: -7, scale: 1.025 }}
              whileTap={{ scale: 0.96 }}
            >
              <AnimatePresence mode="wait">
                {!isOpened ? (
                  <motion.div
                    key="closed"
                    className="absolute inset-0 grid place-items-center px-6"
                    animate={{ rotate: [-0.8, 0.8, -0.8] }}
                    transition={{ duration: 2.3, repeat: Infinity, delay: index * 0.1 }}
                    exit={{ rotateY: 90, opacity: 0 }}
                  >
                    <div>
                      <motion.span
                        className="mb-4 block text-6xl"
                        animate={{ y: [0, -8, 0], scale: [1, 1.06, 1] }}
                        transition={{ duration: 2.1, repeat: Infinity, delay: index * 0.1 }}
                      >
                        {gift.emoji}
                      </motion.span>
                      <span className="font-nunito text-sm font-extrabold" style={{ color: '#7C5266' }}>
                        {gift.label}
                      </span>
                    </div>
                    <span className="absolute right-4 top-4 text-lg opacity-70">✨</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="opened"
                    className="absolute inset-0 flex flex-col items-center justify-center px-6 py-7"
                    initial={{ rotateY: -90, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, type: 'spring' }}
                  >
                    <span className="mb-3 text-4xl">🎉</span>
                    <span className="font-nunito mb-2 text-sm font-extrabold" style={{ color: '#7C5266' }}>
                      {gift.label}
                    </span>
                    <span className="font-nunito text-sm leading-relaxed" style={{ color: '#5A3D5C' }}>
                      {gift.content}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {activeGift !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveGift(null)}
          >
            <div className="absolute inset-0 bg-[#3b2035]/28 backdrop-blur-md" />
            <motion.div
              className="glass-strong relative z-10 w-full max-w-md rounded-[1.35rem] p-7 text-center"
              initial={{ scale: 0.72, y: 34 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.72, y: 34 }}
              transition={{ type: 'spring' }}
              onClick={(event) => event.stopPropagation()}
            >
              <motion.span className="mb-4 block text-6xl" animate={{ scale: [1, 1.16, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                {gifts[activeGift].emoji}
              </motion.span>
              <h3 className="font-pacifico mb-3 text-3xl" style={{ color: '#D4789C' }}>
                {gifts[activeGift].label}
              </h3>
              <p className="font-nunito leading-relaxed" style={{ color: '#5A3D5C' }}>
                {gifts[activeGift].content}
              </p>
              <motion.button
                type="button"
                onClick={() => setActiveGift(null)}
                className="mt-6 rounded-full px-6 py-2.5 font-nunito font-extrabold text-white"
                style={{ background: 'linear-gradient(135deg, #F8BBD0, #E8A0BF)' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
              >
                Keep It 💖
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {allOpened && (
        <motion.div
          className="glass-strong mx-auto mt-10 max-w-xl rounded-[1.25rem] p-6 text-center"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="font-pacifico text-2xl" style={{ color: '#D4789C' }}>
            Bonus unlocked ✨
          </p>
          <p className="font-nunito mt-2 text-sm" style={{ color: '#5A3D5C' }}>
            You found every surprise. This universe officially declares you deeply loved.
          </p>
        </motion.div>
      )}
    </div>
  );
}
