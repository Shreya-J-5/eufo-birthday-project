'use client';

const petals = [
  { left: 8, delay: '0s', size: 18 },
  { left: 34, delay: '4s', size: 14 },
  { left: 71, delay: '2s', size: 16 },
  { left: 88, delay: '6s', size: 13 },
];

const sparkles = [
  { left: 18, top: 22, delay: '0s' },
  { left: 43, top: 14, delay: '1.4s' },
  { left: 73, top: 31, delay: '0.7s' },
  { left: 89, top: 62, delay: '2s' },
  { left: 25, top: 78, delay: '2.6s' },
  { left: 58, top: 86, delay: '1.8s' },
];

export default function Background() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #FFE5F1 0%, #FFD6E8 28%, #EBD7FF 56%, #FFDCC8 82%, #FFF8FB 100%)',
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(255,255,255,0.5),transparent_28%),radial-gradient(circle_at_82%_22%,rgba(255,223,166,0.32),transparent_25%)]" />

      <div className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-white/18 blur-3xl" />
      <div className="absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-[#EBD7FF]/24 blur-3xl" />

      {petals.map((petal) => (
        <span
          key={`${petal.left}-${petal.delay}`}
          className="ambient-petal fixed top-[-8%]"
          style={{
            left: `${petal.left}%`,
            fontSize: petal.size,
            animationDelay: petal.delay,
          }}
        >
          🌸
        </span>
      ))}

      {sparkles.map((sparkle) => (
        <span
          key={`${sparkle.left}-${sparkle.top}`}
          className="ambient-sparkle fixed text-sm"
          style={{
            left: `${sparkle.left}%`,
            top: `${sparkle.top}%`,
            animationDelay: sparkle.delay,
          }}
        >
          ✨
        </span>
      ))}
    </div>
  );
}
