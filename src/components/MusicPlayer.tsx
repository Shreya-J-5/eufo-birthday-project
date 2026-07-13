'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaBackward, FaForward, FaPause, FaPlay } from 'react-icons/fa';

const songs = [
  {
    title: 'Happy Birthday To You',
    artist: 'The Countdown Kids',
    emoji: '🎂',
    src: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/6f/03/83/6f0383fe-ec26-0bde-2ec4-8b50999b01c2/mzaf_9480780762392990762.plus.aac.p.m4a',
  },
  {
    title: 'You Are My Sunshine',
    artist: 'Christina Perri',
    emoji: '☀️',
    src: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/c7/ae/b9/c7aeb9ba-8550-d671-153d-c95ddf982d61/mzaf_13668315491277014206.plus.aac.p.m4a',
  },
  {
    title: 'Count On Me',
    artist: 'Bruno Mars',
    emoji: '🤝',
    src: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/c0/e7/aa/c0e7aa24-489d-4582-201c-82ee3a799cc3/mzaf_16406423657186086119.plus.aac.p.m4a',
  },
  {
    title: 'Best Friend',
    artist: 'Rex Orange County',
    emoji: '💖',
    src: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/c4/5a/e8/c45ae83a-779f-680d-67f9-2564acaf628b/mzaf_10235465774711850402.plus.aac.p.m4a',
  },
  {
    title: 'Weekend Vibes - Chill Holiday Lo-Fi',
    artist: 'FM STAR',
    emoji: '🎵',
    src: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/15/4b/55/154b550c-105f-95d9-c843-d4199285e962/mzaf_5869735578295049611.plus.aac.p.m4a',
  },
  {
    title: 'A Thousand Years',
    artist: 'Christina Perri',
    emoji: '⏳',
    src: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8e/3a/e7/8e3ae749-5e13-a9ca-fef6-61d615bc3087/mzaf_5415208554281396500.plus.aac.p.m4a',
  },
];

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentSong, setCurrentSong] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [status, setStatus] = useState('Ready to play');

  const song = songs[currentSong];

  const playCurrent = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      setStatus('Loading preview...');
      await audio.play();
      setIsPlaying(true);
      setStatus('Playing Apple Music preview');
    } catch {
      setIsPlaying(false);
      setStatus('Tap play again if your browser blocked audio.');
    }
  };

  const pauseCurrent = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
    setStatus('Paused');
  };

  const togglePlay = () => {
    if (isPlaying) {
      pauseCurrent();
      return;
    }

    void playCurrent();
  };

  const loadSong = (index: number, shouldPlay: boolean) => {
    const audio = audioRef.current;
    setCurrentSong(index);
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);
    setStatus(shouldPlay ? 'Loading preview...' : 'Ready to play');

    if (!audio) return;

    audio.pause();
    audio.src = songs[index].src;
    audio.load();

    if (shouldPlay) {
      setTimeout(() => {
        void playCurrent();
      }, 0);
    } else {
      setIsPlaying(false);
    }
  };

  const selectSong = (index: number) => {
    loadSong(index, true);
  };

  const previous = () => {
    loadSong((currentSong - 1 + songs.length) % songs.length, isPlaying);
  };

  const next = () => {
    loadSong((currentSong + 1) % songs.length, isPlaying);
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;

    setCurrentTime(audio.currentTime);
    setDuration(audio.duration);
    setProgress((audio.currentTime / audio.duration) * 100);
  };

  const seek = (value: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;

    audio.currentTime = (value / 100) * audio.duration;
    setProgress(value);
  };

  return (
    <div className="px-4 py-24 md:px-8">
      <audio
        ref={audioRef}
        src={song.src}
        preload="metadata"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleTimeUpdate}
        onEnded={next}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setStatus('This preview could not load. Try another song.');
        }}
      />

      <motion.div
        className="mx-auto mb-14 max-w-2xl text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="font-pacifico text-4xl md:text-5xl" style={{ color: '#D4789C' }}>
          Birthday Playlist 🎵
        </h2>
        <p className="font-dancing mt-4 text-xl md:text-2xl" style={{ color: '#7C5266' }}>
          Real playable song previews for a very loved human.
        </p>
      </motion.div>

      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[26rem_1fr]">
        <motion.section
          className="glass-strong rounded-[1.35rem] p-7"
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="mb-8 flex justify-center">
            <motion.div
              className="relative grid h-52 w-52 place-items-center rounded-full shadow-[0_18px_45px_rgba(39,26,40,0.28)]"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, #F8BBD0 0 13%, #1f1d21 14% 22%, #333 23% 24%, #1d1b1f 25% 45%, #3a333d 46% 47%, #1d1b1f 48% 68%, #3b343d 69% 70%, #18161a 71%)',
              }}
              animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
              transition={isPlaying ? { duration: 3, repeat: Infinity, ease: 'linear' } : { duration: 0.4 }}
            >
              <div className="grid h-20 w-20 place-items-center rounded-full bg-[linear-gradient(135deg,#FFD6E8,#E8A0BF)] text-3xl">
                {song.emoji}
              </div>
              <div className="absolute inset-0 rounded-full bg-[linear-gradient(120deg,transparent_40%,rgba(255,255,255,0.16)_50%,transparent_60%)]" />
            </motion.div>
          </div>

          <div className="mb-6 text-center">
            <p className="font-nunito text-lg font-extrabold" style={{ color: '#5A3D5C' }}>
              {song.title}
            </p>
            <p className="font-nunito text-sm font-bold" style={{ color: '#8B5A6B' }}>
              {song.artist}
            </p>
            <p className="font-nunito mt-2 text-xs font-bold" style={{ color: '#9B6680' }}>
              {status}
            </p>
          </div>

          <div className="mb-3">
            <input
              aria-label="Song progress"
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={(event) => seek(Number(event.target.value))}
              className="music-range w-full"
            />
            <div className="mt-2 flex justify-between font-nunito text-xs font-bold" style={{ color: '#8B5A6B' }}>
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-5">
            <IconButton label="Previous song" onClick={previous}>
              <FaBackward />
            </IconButton>
            <motion.button
              type="button"
              aria-label={isPlaying ? 'Pause playlist' : 'Play playlist'}
              onClick={togglePlay}
              className="grid h-14 w-14 place-items-center rounded-full text-xl text-white shadow-[0_12px_30px_rgba(212,120,156,0.26)]"
              style={{ background: 'linear-gradient(135deg, #F8BBD0, #E8A0BF)' }}
              whileHover={{ scale: 1.09 }}
              whileTap={{ scale: 0.94 }}
            >
              {isPlaying ? <FaPause /> : <FaPlay className="ml-1" />}
            </motion.button>
            <IconButton label="Next song" onClick={next}>
              <FaForward />
            </IconButton>
          </div>
        </motion.section>

        <section className="space-y-3">
          {songs.map((item, index) => {
            const selected = index === currentSong;

            return (
              <motion.button
                key={item.title}
                type="button"
                className="glass flex w-full items-center gap-4 rounded-[1rem] px-4 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#D4789C]"
                style={{ background: selected ? 'rgba(248,187,208,0.38)' : undefined }}
                onClick={() => selectSong(index)}
                whileHover={{ x: 6, backgroundColor: 'rgba(248,187,208,0.22)' }}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.055 }}
                viewport={{ once: true }}
              >
                <span className="text-2xl">{item.emoji}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-nunito text-sm font-extrabold" style={{ color: '#5A3D5C' }}>
                    {item.title}
                  </span>
                  <span className="block truncate font-nunito text-xs font-bold" style={{ color: '#8B5A6B' }}>
                    {item.artist}
                  </span>
                </span>
                {selected && isPlaying && (
                  <span className="flex h-5 items-end gap-0.5">
                    {[0, 1, 2].map((bar) => (
                      <motion.span
                        key={bar}
                        className="w-1 rounded-full bg-[#E8A0BF]"
                        animate={{ height: ['5px', '18px', '5px'] }}
                        transition={{ duration: 0.7, repeat: Infinity, delay: bar * 0.15 }}
                      />
                    ))}
                  </span>
                )}
              </motion.button>
            );
          })}
        </section>
      </div>
    </div>
  );
}

function IconButton({ children, label, onClick }: { children: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="grid h-11 w-11 place-items-center rounded-full bg-white/45 text-[#8B5A6B] shadow-[0_8px_18px_rgba(248,187,208,0.22)]"
      whileHover={{ scale: 1.12, y: -2 }}
      whileTap={{ scale: 0.94 }}
    >
      {children}
    </motion.button>
  );
}

function formatTime(value: number) {
  if (!Number.isFinite(value) || value <= 0) return '0:00';

  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60)
    .toString()
    .padStart(2, '0');

  return `${minutes}:${seconds}`;
}
