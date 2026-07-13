'use client';

import { motion } from 'framer-motion';
import { rotation } from '@/lib/celebration';

const reasons = [
  'You make everyone smile 😊',
  "You're incredibly kind 💝",
  'You laugh at my terrible jokes 😂',
  'You always support me 🤗',
  'Your hugs feel like home 🫶',
  "You're braver than you know 💪",
  'You light up every room ✨',
  "You're the best listener 👂",
  'Your laugh is contagious 😄',
  'You make the world better 🌍',
  'You never give up 🔥',
  "You're an amazing friend 💖",
  'You inspire everyone 🌟',
  'You have the biggest heart ❤️',
  "You're incredibly talented 🎨",
  'You make ordinary days special 🌈',
  "You're one in a million 💎",
  'You always keep it real 💯',
  "You're my favorite person 👑",
  "You're effortlessly cool 😎",
  'Your smile is magical 🪄',
  'You give the best advice 🧠',
  "You're a ray of sunshine ☀️",
  'You make life fun 🎉',
  "You're simply the best 🏆",
];

export default function ReasonsCards() {
  return (
    <div className="px-4 py-24 md:px-8">
      <motion.div
        className="mx-auto mb-16 max-w-2xl text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="font-pacifico text-4xl md:text-5xl" style={{ color: '#D4789C' }}>
          25 Reasons You&apos;re Amazing 💫
        </h2>
        <p className="font-dancing mt-4 text-xl md:text-2xl" style={{ color: '#7C5266' }}>
          There are a million more, but this is a very cute start.
        </p>
      </motion.div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {reasons.map((reason, index) => (
          <motion.article
            key={reason}
            className="glass group relative min-h-32 overflow-hidden rounded-[1.15rem] px-5 py-5 shadow-[0_16px_40px_rgba(248,187,208,0.2)]"
            style={{
              transform: `rotate(${rotation(index, 3, 9)}deg)`,
              animation: `floatSlow ${4.4 + (index % 5) * 0.35}s ease-in-out ${index * 0.08}s infinite`,
            }}
            initial={{ opacity: 0, y: 28, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.48, delay: index * 0.025 }}
            viewport={{ once: true }}
            whileHover={{
              y: -8,
              scale: 1.045,
              rotate: 0,
              boxShadow: '0 18px 42px rgba(212, 120, 156, 0.28)',
            }}
          >
            <div className="absolute inset-0 rounded-[1.15rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.35),rgba(235,215,255,0.22))] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <p className="relative z-10 font-nunito text-sm font-extrabold leading-snug md:text-[0.95rem]" style={{ color: '#5A3D5C' }}>
              {reason}
            </p>
            <motion.span
              className="absolute bottom-3 right-3 text-lg opacity-0 transition-opacity group-hover:opacity-100"
              animate={{ rotate: [0, 18, -18, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 2.4, repeat: Infinity }}
            >
              ✨
            </motion.span>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
