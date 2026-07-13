declare module 'canvas-confetti' {
  type ConfettiOptions = {
    particleCount?: number;
    spread?: number;
    startVelocity?: number;
    scalar?: number;
    origin?: { x?: number; y?: number };
    colors?: string[];
    shapes?: string[];
    ticks?: number;
    gravity?: number;
    drift?: number;
    angle?: number;
  };

  export default function confetti(options?: ConfettiOptions): Promise<null> | null;
}
