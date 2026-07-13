"use client";

import { ChangeEvent, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { rotation } from "@/lib/celebration";

const memories = [
  {
    slug: "memory-01",
    caption: "The day we met first",
    date: "Chapter one",
    sticker: "🐰",
  },
  {
    slug: "memory-02",
    caption: "i look bad but thats okay atlesat we met xD",
    date: "A golden little memory",
    sticker: "💖",
  },
  {
    slug: "memory-03",
    caption: "hot ah mommy",
    date: "Glow day",
    sticker: "🌼",
  },
  {
    slug: "memory-04",
    caption: "cutie to hai bhai",
    date: "Sparkle hour",
    sticker: "✨",
  },
  {
    slug: "memory-05",
    caption: "crazy video calls",
    date: "Tiny chaos",
    sticker: "🍓",
  },
  {
    slug: "memory-06",
    caption: "hehehehe",
    date: "Soft day",
    sticker: "🎀",
  },
];

export default function MemoryTimeline() {
  return (
    <div className="relative mx-auto w-full px-4 py-20 md:px-8">
      <motion.div
        className="mx-auto mb-14 max-w-2xl text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2
          className="font-pacifico text-4xl md:text-5xl"
          style={{ color: "#D4789C" }}
        >
          Our Beautiful Memories 📸
        </h2>
        <p
          className="font-dancing mt-4 text-xl md:text-2xl"
          style={{ color: "#7C5266" }}
        >
          Six little frames, kept in the exact order they happened in my heart.
        </p>
      </motion.div>

      <div className="relative mx-auto max-w-6xl">
        <div
          className="absolute left-1/2 top-8 hidden h-[calc(100%-4rem)] w-px -translate-x-1/2 md:block"
          style={{
            background:
              "linear-gradient(180deg, transparent, #F8BBD0, #EBD7FF, #FFDCC8, #F8BBD0, transparent)",
          }}
        />

        <div className="space-y-10 md:space-y-14">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.slug}
              className={`grid items-center gap-5 md:grid-cols-[1fr_auto_1fr] ${
                index % 2 === 1 ? "md:[&>*:first-child]:col-start-3" : ""
              }`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -44 : 44 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              viewport={{ once: true, amount: 0.28 }}
            >
              <motion.article
                className="polaroid group relative mx-auto w-full max-w-[22rem] rounded-[1.2rem]"
                style={
                  {
                    "--rotation": `${rotation(index, 5, 4)}deg`,
                  } as React.CSSProperties
                }
                whileHover={{ y: -12, scale: 1.03, rotate: 0 }}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[0.95rem] bg-[#FFE5F1]">
                  <MemoryPhoto
                    slug={memory.slug}
                    alt={memory.caption}
                    index={index}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(248,187,208,0.15))]" />
                  <motion.span
                    className="absolute right-3 top-3 text-xl opacity-0 drop-shadow transition-opacity group-hover:opacity-100"
                    initial={false}
                    whileHover={{ scale: 1.25 }}
                  >
                    💖
                  </motion.span>
                </div>

                <div className="pt-4 text-center">
                  <p
                    className="font-nunito text-sm font-extrabold leading-snug"
                    style={{ color: "#5A3D5C" }}
                  >
                    {memory.caption}
                  </p>
                  <p
                    className="font-dancing mt-1 text-sm"
                    style={{ color: "#8B5A6B" }}
                  >
                    {memory.date}
                  </p>
                </div>

                <motion.span
                  className="absolute -right-3 -top-3 text-3xl"
                  animate={{ rotate: [0, 10, -8, 0], y: [0, -3, 0] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                >
                  {memory.sticker}
                </motion.span>
              </motion.article>

              <div className="relative z-10 hidden h-11 w-11 place-items-center rounded-full border border-white/70 bg-white/80 text-xl shadow-[0_12px_28px_rgba(248,187,208,0.3)] md:grid">
                🎀
              </div>

              <div className="hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MemoryPhoto({
  slug,
  alt,
  index,
}: {
  slug: string;
  alt: string;
  index: number;
}) {
  const candidates = [
    `/memories/${slug}.jpg`,
    `/memories/${slug}.jpeg`,
    `/memories/${slug}.png`,
    `/memories/${slug}.webp`,
  ];
  const [sourceIndex, setSourceIndex] = useState(0);
  const [uploadedSource, setUploadedSource] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);

  const activeSource = uploadedSource ?? candidates[sourceIndex];

  const handleError = () => {
    if (uploadedSource) {
      setUploadedSource(null);
      return;
    }

    if (sourceIndex < candidates.length - 1) {
      setSourceIndex((current) => current + 1);
      return;
    }

    setMissing(true);
  };

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== "string") return;

      setUploadedSource(reader.result);
      setMissing(false);
    };

    reader.readAsDataURL(file);
  };

  if (missing && !uploadedSource) {
    return (
      <label className="absolute inset-0 z-10 flex cursor-pointer flex-col items-center justify-center bg-[linear-gradient(180deg,#FFE5F1,#FFD6E8)] px-6 text-center">
        <span className="text-5xl">📷</span>
        <span
          className="font-nunito mt-4 text-sm font-extrabold"
          style={{ color: "#7C5266" }}
        >
          Add photo {index + 1}
        </span>
        <span
          className="font-nunito mt-1 text-xs font-bold"
          style={{ color: "#9B6680" }}
        >
          Or place `{slug}.jpg` in public/memories
        </span>
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={handleUpload}
        />
      </label>
    );
  }

  return (
    <Image
      src={activeSource}
      alt={alt}
      fill
      unoptimized={activeSource.startsWith("data:")}
      sizes="(max-width: 768px) 88vw, 352px"
      className="object-cover transition-transform duration-500 group-hover:scale-105"
      priority={index < 2}
      onError={handleError}
    />
  );
}
