export type Particle = {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  rotate: number;
};

export function seeded(index: number, salt = 1) {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function rounded(value: number) {
  return Number(value.toFixed(4));
}

export function range(count: number) {
  return Array.from({ length: count }, (_, index) => index);
}

export function makeParticles(count: number, salt: number): Particle[] {
  return range(count).map((index) => ({
    id: index,
    left: rounded(seeded(index, salt) * 100),
    top: rounded(seeded(index, salt + 2) * 100),
    size: rounded(10 + seeded(index, salt + 4) * 18),
    duration: rounded(3 + seeded(index, salt + 6) * 8),
    delay: rounded(seeded(index, salt + 8) * 5),
    drift: rounded((seeded(index, salt + 10) - 0.5) * 120),
    rotate: rounded(seeded(index, salt + 12) * 720),
  }));
}

export function rotation(index: number, amount = 8, salt = 31) {
  return rounded((seeded(index, salt) - 0.5) * amount);
}

export const palette = [
  "#FFD6E8",
  "#F8BBD0",
  "#FFE5F1",
  "#EBD7FF",
  "#FFDCC8",
  "#E8A0BF",
  "#FFDFA6",
  "#DDF6F0",
];
