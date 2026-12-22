import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

const S = 1920 / 1672;
const CYCLE = 150; // 5 detik; 450 / 150 = 3 siklus penuh -> seamless
const TAU = Math.PI * 2;

// Titik awal dengkuran: di atas kepala kucing (koordinat ilustrasi -> kanvas)
const ORIGIN_X = 600 * S;
const ORIGIN_Y = 450 * S;

const SNORES = [
  { offset: 0, size: 1.0, drift: 0, swayPhase: 0 },
  { offset: 50, size: 0.82, drift: 26, swayPhase: 0.33 },
  { offset: 100, size: 0.92, drift: -18, swayPhase: 0.66 },
];

const Z: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ overflow: "visible" }}>
    {/* kontur gelap lembut agar terbaca di langit malam & dinding */}
    <path
      d="M14 14 L50 14 L14 50 L50 50"
      fill="none"
      stroke="#2a2250"
      strokeOpacity={0.55}
      strokeWidth={15}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 14 L50 14 L14 50 L50 50"
      fill="none"
      stroke="#fff4d9"
      strokeWidth={8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Snore: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Snore layer" style={{ pointerEvents: "none" }}>
      {SNORES.map((z, i) => {
        const local = (frame + z.offset) % CYCLE;
        const t = local / CYCLE;
        const ease = Easing.out(Easing.quad)(t);

        const x =
          ORIGIN_X +
          z.drift +
          ease * 70 +
          Math.sin(TAU * (t * 1.5 + z.swayPhase)) * 16;
        const y = ORIGIN_Y - ease * 300;

        const opacity = interpolate(local, [0, 22, 95, CYCLE], [0, 0.95, 0.85, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const scale = interpolate(local, [0, CYCLE], [0.45, 1.35], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        const rotate = -12 + Math.sin(TAU * (t + z.swayPhase)) * 8;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              opacity,
              scale: String(scale),
              rotate: `${rotate}deg`,
              filter: "drop-shadow(0 0 10px rgba(255, 233, 180, 0.6))",
            }}
          >
            <Z size={78 * z.size} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
