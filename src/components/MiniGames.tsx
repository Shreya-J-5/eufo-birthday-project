'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { range, seeded } from '@/lib/celebration';

type GameId = 'hearts' | 'bunny' | 'balloons' | 'stars';

const gameCards: { id: GameId; name: string; emoji: string; desc: string }[] = [
  { id: 'hearts', name: 'Catch Hearts', emoji: '💖', desc: 'Catch 10 falling hearts' },
  { id: 'bunny', name: 'Feed Bunny', emoji: '🐰', desc: 'Share 8 strawberries' },
  { id: 'balloons', name: 'Pop Balloons', emoji: '🎈', desc: 'Pop 10 balloons' },
  { id: 'stars', name: 'Collect Stars', emoji: '⭐', desc: 'Collect 8 stars' },
];

const surpriseMessages = [
  'You unlocked a virtual hug 🤗',
  'You unlocked a dessert date coupon 🍰',
  'You unlocked emergency best-friend support 💌',
  'You unlocked one extra wish from the universe 🌟',
];

export default function MiniGames() {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [won, setWon] = useState<Set<GameId>>(new Set());

  const handleWin = useCallback((game: GameId) => {
    setWon((prev) => new Set(prev).add(game));
    setActiveGame(null);
  }, []);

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
          Mini Games 🎮
        </h2>
        <p className="font-dancing mt-4 text-xl md:text-2xl" style={{ color: '#7C5266' }}>
          Play a little, unlock a little more love.
        </p>
      </motion.div>

      <div className="mx-auto max-w-4xl">
        <AnimatePresence mode="wait">
          {!activeGame ? (
            <motion.div
              key="menu"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: 20 }}
            >
              {gameCards.map((game, index) => (
                <motion.button
                  key={game.id}
                  type="button"
                  className="glass-strong relative min-h-48 rounded-[1.2rem] p-5 text-center outline-none focus-visible:ring-2 focus-visible:ring-[#D4789C]"
                  onClick={() => setActiveGame(game.id)}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.045, y: -6 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <motion.span className="mb-4 block text-5xl" animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity, delay: index * 0.1 }}>
                    {game.emoji}
                  </motion.span>
                  <span className="block font-nunito font-extrabold" style={{ color: '#5A3D5C' }}>
                    {game.name}
                  </span>
                  <span className="mt-1 block font-nunito text-xs font-bold" style={{ color: '#8B5A6B' }}>
                    {game.desc}
                  </span>
                  {won.has(game.id) && (
                    <motion.span className="absolute -right-2 -top-2 text-3xl" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
                      🏆
                    </motion.span>
                  )}
                </motion.button>
              ))}
            </motion.div>
          ) : (
            <motion.div key="game" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }}>
              <motion.button
                type="button"
                onClick={() => setActiveGame(null)}
                className="mb-4 rounded-full px-5 py-2 font-nunito text-sm font-extrabold text-white"
                style={{ background: 'linear-gradient(135deg, #F8BBD0, #E8A0BF)' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
              >
                ← Back to Games
              </motion.button>

              {activeGame === 'hearts' && <CatchHearts onWin={() => handleWin('hearts')} />}
              {activeGame === 'bunny' && <FeedBunny onWin={() => handleWin('bunny')} />}
              {activeGame === 'balloons' && <PopBalloons onWin={() => handleWin('balloons')} />}
              {activeGame === 'stars' && <CollectStars onWin={() => handleWin('stars')} />}
            </motion.div>
          )}
        </AnimatePresence>

        {won.size > 0 && (
          <motion.div className="glass mt-8 rounded-[1.2rem] p-6 text-center" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
            <p className="font-pacifico text-2xl" style={{ color: '#D4789C' }}>
              Surprise Unlocked 🎉
            </p>
            <p className="font-nunito mt-3 text-sm leading-relaxed" style={{ color: '#5A3D5C' }}>
              {range(won.size)
                .map((index) => surpriseMessages[index])
                .join('  •  ')}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function CatchHearts({ onWin }: { onWin: () => void }) {
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number; caught: boolean }[]>([]);
  const spawnRef = useRef(0);

  useEffect(() => {
    const spawn = setInterval(() => {
      spawnRef.current += 1;
      const id = spawnRef.current;
      setHearts((prev) => [
        ...prev.filter((heart) => !heart.caught && heart.y < 330).slice(-10),
        { id, x: 8 + seeded(id, 70) * 84, y: 0, caught: false },
      ]);
    }, 720);

    const fall = setInterval(() => {
      setHearts((prev) => prev.map((heart) => (heart.caught ? heart : { ...heart, y: heart.y + 4 })));
    }, 46);

    return () => {
      clearInterval(spawn);
      clearInterval(fall);
    };
  }, []);

  useEffect(() => {
    if (score >= 10) onWin();
  }, [score, onWin]);

  const catchHeart = (id: number) => {
    setHearts((prev) => prev.map((heart) => (heart.id === id ? { ...heart, caught: true } : heart)));
    setScore((value) => value + 1);
  };

  return (
    <GameBoard label={`Score: ${score}/10 💖`} footer="Tap the falling hearts">
      {hearts.map(
        (heart) =>
          !heart.caught && (
            <motion.button
              key={heart.id}
              type="button"
              className="absolute cursor-pointer border-0 bg-transparent text-3xl"
              style={{ left: `${heart.x}%`, top: heart.y }}
              onClick={() => catchHeart(heart.id)}
              whileTap={{ scale: 1.55 }}
            >
              💖
            </motion.button>
          ),
      )}
    </GameBoard>
  );
}

function FeedBunny({ onWin }: { onWin: () => void }) {
  const [score, setScore] = useState(0);
  const [berries, setBerries] = useState(() =>
    range(8).map((id) => ({
      id,
      x: 8 + seeded(id, 82) * 82,
      y: 42 + seeded(id, 84) * 190,
      fed: false,
    })),
  );

  useEffect(() => {
    if (score >= 8) onWin();
  }, [score, onWin]);

  const feed = (id: number) => {
    setBerries((prev) => prev.map((berry) => (berry.id === id ? { ...berry, fed: true } : berry)));
    setScore((value) => value + 1);
  };

  return (
    <GameBoard label={`Fed: ${score}/8 🍓`} footer="Tap strawberries to feed the bunny">
      <motion.div
        className="absolute bottom-9 left-1/2 -translate-x-1/2 text-7xl"
        animate={{ y: [0, -8, 0], rotate: [0, 2, -2, 0] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      >
        🐰
      </motion.div>
      {berries.map(
        (berry) =>
          !berry.fed && (
            <motion.button
              key={berry.id}
              type="button"
              className="absolute border-0 bg-transparent text-3xl"
              style={{ left: `${berry.x}%`, top: berry.y }}
              onClick={() => feed(berry.id)}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, delay: berry.id * 0.12 }}
              whileTap={{ scale: 0.35, opacity: 0 }}
            >
              🍓
            </motion.button>
          ),
      )}
    </GameBoard>
  );
}

function PopBalloons({ onWin }: { onWin: () => void }) {
  const [score, setScore] = useState(0);
  const [balloons, setBalloons] = useState(() =>
    range(15).map((id) => ({
      id,
      x: 5 + seeded(id, 90) * 88,
      duration: 2 + seeded(id, 92),
      popped: false,
    })),
  );

  useEffect(() => {
    if (score >= 10) onWin();
  }, [score, onWin]);

  const pop = (id: number) => {
    setBalloons((prev) => prev.map((balloon) => (balloon.id === id ? { ...balloon, popped: true } : balloon)));
    setScore((value) => value + 1);
  };

  return (
    <GameBoard label={`Popped: ${score}/10 🎈`} footer="Pop 10 balloons">
      {balloons.map(
        (balloon, index) =>
          !balloon.popped && (
            <motion.button
              key={balloon.id}
              type="button"
              className="absolute border-0 bg-transparent text-4xl"
              style={{ left: `${balloon.x}%` }}
              animate={{ y: [282 - index * 11, 250 - index * 11, 282 - index * 11] }}
              transition={{ duration: balloon.duration, repeat: Infinity }}
              onClick={() => pop(balloon.id)}
              whileTap={{ scale: 1.8, opacity: 0 }}
            >
              🎈
            </motion.button>
          ),
      )}
    </GameBoard>
  );
}

function CollectStars({ onWin }: { onWin: () => void }) {
  const [score, setScore] = useState(0);
  const [stars, setStars] = useState(() =>
    range(8).map((id) => ({
      id,
      x: 8 + seeded(id, 104) * 84,
      y: 44 + seeded(id, 106) * 210,
      collected: false,
    })),
  );

  useEffect(() => {
    if (score >= 8) onWin();
  }, [score, onWin]);

  const collect = (id: number) => {
    setStars((prev) => prev.map((star) => (star.id === id ? { ...star, collected: true } : star)));
    setScore((value) => value + 1);
  };

  return (
    <GameBoard label={`Stars: ${score}/8 ⭐`} footer="Collect the twinkling stars">
      {stars.map(
        (star) =>
          !star.collected && (
            <motion.button
              key={star.id}
              type="button"
              className="absolute border-0 bg-transparent text-3xl"
              style={{ left: `${star.x}%`, top: star.y }}
              animate={{ scale: [0.85, 1.25, 0.85], rotate: [0, 14, -14, 0] }}
              transition={{ duration: 1.7, repeat: Infinity, delay: star.id * 0.14 }}
              onClick={() => collect(star.id)}
              whileTap={{ scale: 1.6, opacity: 0 }}
            >
              ⭐
            </motion.button>
          ),
      )}
    </GameBoard>
  );
}

function GameBoard({ children, label, footer }: { children: React.ReactNode; label: string; footer: string }) {
  return (
    <div
      className="relative h-80 w-full overflow-hidden rounded-[1.2rem] border border-white/70 shadow-[0_18px_48px_rgba(248,187,208,0.24)]"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(255,229,241,0.72), rgba(235,215,255,0.7)), url('/assets/pink-storybook-universe.png')",
        backgroundPosition: 'center',
        backgroundSize: 'cover',
      }}
    >
      <div className="absolute right-3 top-3 z-10 rounded-full bg-white/60 px-3 py-1 font-nunito text-sm font-extrabold backdrop-blur-md" style={{ color: '#D4789C' }}>
        {label}
      </div>
      {children}
      <div className="font-dancing absolute inset-x-0 bottom-3 text-center text-base" style={{ color: '#7C5266' }}>
        {footer}
      </div>
    </div>
  );
}
