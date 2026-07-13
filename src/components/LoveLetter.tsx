"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { makeParticles } from "@/lib/celebration";

const letterText = `My cutu eufo,

Happy Birthday to the person who makes life feel softer, brighter, and infinitely more fun.

I hope today wraps you in the same warmth you give everyone else so naturally. You have this magical way of making ordinary moments feel like tiny stories worth keeping forever.

Thank you for every laugh, every late-night conversation, every ridiculous idea, every comforting silence, and every time you made me feel understood without needing a long explanation.

You deserve a year full of gentle days, loud wins, sweet surprises, and people who remind you how deeply loved you are.

No matter where life takes us, I will always be grateful that I met you.

Happy Birthday, my beautiful soul. 💖

With all my Eufo,
I'm always with you no matter what. 💕`;

const fallingPetals = makeParticles(7, 40);

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [typingDone, setTypingDone] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setDisplayedText(letterText.slice(0, index));

      if (index >= letterText.length) {
        setTypingDone(true);
        clearInterval(timer);
      }
    }, 18);

    return () => clearInterval(timer);
  }, [isOpen]);

  const openLetter = () => {
    setDisplayedText("");
    setTypingDone(false);
    setIsOpen(true);
  };

  return (
    <div className="px-4 py-24 md:px-8">
      <motion.div
        className="mx-auto mb-16 max-w-2xl text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2
          className="font-pacifico text-4xl md:text-5xl"
          style={{ color: "#D4789C" }}
        >
          A Letter For You 💌
        </h2>
        <p
          className="font-dancing mt-4 text-xl md:text-2xl"
          style={{ color: "#7C5266" }}
        >
          Straight from my heart to yours.
        </p>
      </motion.div>

      <div className="mx-auto max-w-3xl">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="envelope"
              type="button"
              className="mx-auto flex cursor-pointer flex-col items-center border-0 bg-transparent text-center outline-none"
              onClick={openLetter}
              exit={{ scale: 0.82, opacity: 0 }}
              whileTap={{ scale: 0.97 }}
            >
              <motion.div
                className="relative h-52 w-80 overflow-hidden rounded-[1.35rem] border border-white/70 shadow-[0_22px_60px_rgba(212,120,156,0.28)]"
                style={{
                  background: "linear-gradient(135deg, #FFD6E8, #F8BBD0)",
                }}
                animate={{ y: [0, -8, 0], rotate: [0, -1, 1, 0] }}
                transition={{ duration: 3.4, repeat: Infinity }}
              >
                <div
                  className="absolute inset-x-0 top-0 h-28"
                  style={{
                    background: "linear-gradient(135deg, #F8BBD0, #E8A0BF)",
                    clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                  }}
                />
                <div className="absolute bottom-4 left-1/2 h-20 w-60 -translate-x-1/2 rounded-t-2xl bg-white/80" />
                <motion.div
                  className="absolute left-1/2 top-16 -translate-x-1/2 text-5xl"
                  animate={{ scale: [1, 1.16, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                >
                  💖
                </motion.div>
              </motion.div>
              <span
                className="font-dancing mt-5 text-xl"
                style={{ color: "#D4789C" }}
              >
                Tap to open 💌
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="letter"
              className="relative"
              initial={{ scale: 0.78, opacity: 0, rotateX: -78 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0 }}
              transition={{ duration: 0.85, type: "spring" }}
            >
              <div
                className="handwritten-paper relative rounded-[1.35rem] border border-white/80 p-7 shadow-[0_22px_70px_rgba(212,120,156,0.22)] md:p-11"
                style={{ minHeight: 440 }}
              >
                <span className="absolute right-5 top-4 text-2xl">🌸</span>
                <span className="absolute bottom-4 left-5 text-2xl">🎀</span>

                <p
                  className="font-dancing whitespace-pre-wrap text-lg leading-relaxed md:text-xl"
                  style={{ color: "#5A3D5C" }}
                >
                  {displayedText}
                  {!typingDone && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.55, repeat: Infinity }}
                    >
                      |
                    </motion.span>
                  )}
                </p>

                {typingDone && (
                  <motion.div
                    className="pt-5 text-center text-5xl"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring" }}
                  >
                    💖
                  </motion.div>
                )}
              </div>

              {fallingPetals.map((petal, index) => (
                <motion.span
                  key={petal.id}
                  className="pointer-events-none absolute text-lg"
                  style={{ left: `${8 + petal.left * 0.82}%`, top: -24 }}
                  animate={{
                    y: [0, 640],
                    x: [0, petal.drift],
                    rotate: [0, petal.rotate],
                  }}
                  transition={{
                    duration: 6 + petal.duration / 2,
                    repeat: Infinity,
                    delay: index * 0.9,
                  }}
                >
                  🌸
                </motion.span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
