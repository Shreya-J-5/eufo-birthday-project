'use client';

import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { rotation } from '@/lib/celebration';

type Wish = {
  name: string;
  wish: string;
  color: string;
};

const defaultWishes: Wish[] = [
  { name: 'A Friend', wish: 'Happy birthday! You deserve all the love in the world. 💖', color: '#FFD6E8' },
  { name: 'The Universe', wish: 'Sending you cosmic birthday sparkle and very soft days. 🌟', color: '#EBD7FF' },
  { name: 'Your BFF', wish: 'Another year of being wildly, wonderfully you. 🎉', color: '#FFDCC8' },
];

const noteColors = ['#FFD6E8', '#EBD7FF', '#FFDCC8', '#FFE5F1', '#F8BBD0', '#DDF6F0'];

export default function WishWall() {
  const [wishes, setWishes] = useState(defaultWishes);
  const [name, setName] = useState('');
  const [wish, setWish] = useState('');

  const addWish = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !wish.trim()) return;

    setWishes((prev) => [
      ...prev,
      {
        name: name.trim(),
        wish: wish.trim(),
        color: noteColors[prev.length % noteColors.length],
      },
    ]);
    setName('');
    setWish('');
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
          Wish Wall ✨
        </h2>
        <p className="font-dancing mt-4 text-xl md:text-2xl" style={{ color: '#7C5266' }}>
          Leave a tiny note in the pink universe.
        </p>
      </motion.div>

      <div className="mx-auto max-w-5xl">
        <motion.form
          onSubmit={addWish}
          className="glass-strong mx-auto mb-10 max-w-md rounded-[1.2rem] p-6"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name 🌸"
            maxLength={30}
            className="mb-3 w-full rounded-[0.9rem] border border-white/70 bg-white/65 px-4 py-3 font-nunito text-sm font-bold outline-none focus:ring-2 focus:ring-[#F8BBD0]"
            style={{ color: '#5A3D5C' }}
          />
          <textarea
            value={wish}
            onChange={(event) => setWish(event.target.value)}
            placeholder="Write your wish... 💌"
            maxLength={150}
            rows={3}
            className="mb-3 w-full resize-none rounded-[0.9rem] border border-white/70 bg-white/65 px-4 py-3 font-nunito text-sm font-bold outline-none focus:ring-2 focus:ring-[#F8BBD0]"
            style={{ color: '#5A3D5C' }}
          />
          <div className="mb-3 text-right font-nunito text-xs font-bold" style={{ color: '#8B5A6B' }}>
            {wish.length}/150
          </div>
          <motion.button
            type="submit"
            className="w-full rounded-[0.9rem] py-3 font-nunito font-extrabold text-white shadow-[0_12px_28px_rgba(212,120,156,0.22)]"
            style={{ background: 'linear-gradient(135deg, #F8BBD0, #E8A0BF)' }}
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.98 }}
          >
            Post Wish 💖
          </motion.button>
        </motion.form>

        <div className="flex flex-wrap justify-center gap-4">
          {wishes.map((item, index) => (
            <motion.article
              key={`${item.name}-${index}`}
              className="sticky-note relative min-h-44 w-56 rounded-[1rem] p-5"
              style={
                {
                  '--rotation': `${rotation(index, 8, 115)}deg`,
                  background: `linear-gradient(135deg, ${item.color}, rgba(255,255,255,0.9))`,
                  animation: `floatSlow ${4.2 + (index % 4) * 0.35}s ease-in-out ${index * 0.14}s infinite`,
                } as React.CSSProperties
              }
              initial={{ opacity: 0, scale: 0.86, rotate: rotation(index, 10, 118) }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.055 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotate: 0 }}
            >
              <p className="font-nunito mb-3 text-sm font-bold leading-relaxed" style={{ color: '#5A3D5C' }}>
                {item.wish}
              </p>
              <p className="font-dancing text-sm" style={{ color: '#8B5A6B' }}>
                - {item.name}
              </p>
              <span className="absolute -right-1 -top-2 text-xl">📌</span>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
