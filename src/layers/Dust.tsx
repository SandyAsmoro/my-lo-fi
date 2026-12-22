import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";

const S = 1920 / 1672;
const COUNT = 60;
// Pusat cahaya lampu (koordinat ilustrasi) -> debu lebih terang di dekat lampu
const LAMP_X = 170 * S;
const LAMP_Y = 320 * S;

const TAU = Math.PI * 2;

export const Dust: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = frame / durationInFrames; // 0..1 sepanjang loop

  const particles = Array.from({ length: COUNT }, (_, i) => {
    const x0 = random(`dust-x-${i}`) * 1920;
    const y0 = random(`dust-y-${i}`) * 1080;
    const size = 2 + random(`dust-s-${i}`) * 5;

    // Semua frekuensi bilangan bulat -> posisi frame 450 == frame 0 (seamless)
    const mx1 = 1 + Math.floor(random(`dust-mx1-${i}`) * 2); // 1..2
    const my1 = 1 + Math.floor(random(`dust-my1-${i}`) * 2); // 1..2
    const mx2 = 2 + Math.floor(random(`dust-mx2-${i}`) * 2); // 2..3
    const my2 = 2 + Math.floor(random(`dust-my2-${i}`) * 2); // 2..3

    const ax1 = 40 + random(`dust-ax1-${i}`) * 90;
    const ay1 = 30 + random(`dust-ay1-${i}`) * 80;
    const ax2 = 8 + random(`dust-ax2-${i}`) * 22;
    const ay2 = 8 + random(`dust-ay2-${i}`) * 22;

    const x =
      x0 +
      ax1 * Math.sin(TAU * (mx1 * t + random(`dust-px1-${i}`))) +
      ax2 * Math.sin(TAU * (mx2 * t + random(`dust-px2-${i}`)));
    const y =
      y0 +
      ay1 * Math.sin(TAU * (my1 * t + random(`dust-py1-${i}`))) +
      ay2 * Math.cos(TAU * (my2 * t + random(`dust-py2-${i}`)));

    const twinkleCycles = 2 + Math.floor(random(`dust-tc-${i}`) * 4); // 2..5
    const twinkle =
      0.55 + 0.45 * Math.sin(TAU * (twinkleCycles * t + random(`dust-tp-${i}`)));

    const dist = Math.hypot(x - LAMP_X, y - LAMP_Y);
    const lampBoost = 0.45 + 0.55 * Math.exp(-(dist * dist) / (2 * 650 * 650));

    return {
      key: i,
      x,
      y,
      size,
      opacity: Math.min(1, twinkle * lampBoost * (0.6 + random(`dust-o-${i}`) * 0.4)),
    };
  });

  return (
    <AbsoluteFill
      name="Dust layer"
      style={{ pointerEvents: "none", mixBlendMode: "screen" }}
    >
      {particles.map((p) => (
        <div
          key={p.key}
          style={{
            position: "absolute",
            left: p.x - p.size / 2,
            top: p.y - p.size / 2,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: "#fff1c9",
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 3}px ${p.size * 0.8}px rgba(255, 214, 140, 0.55)`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};
