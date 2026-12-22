import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";

// Ilustrasi asli 1672x941 -> kanvas 1920x1080
const S = 1920 / 1672;

// Area kaca jendela (koordinat ilustrasi), tidak menutupi telinga kucing
const GLASS: [number, number][] = [
  [300, 30],
  [806, 30],
  [806, 356],
  [776, 350],
  [748, 382],
  [722, 408],
  [300, 412],
];
const GLASS_POINTS = GLASS.map(([x, y]) => `${x * S},${y * S}`).join(" ");

const DROP_COUNT = 90;
const SLANT = 0.3; // kemiringan: geser horizontal per 1px jatuh (ke kiri-bawah)
const TOP = 20;
const HEIGHT = 420;

export const Rain: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const norm = Math.sqrt(1 + SLANT * SLANT);
  const dirX = -SLANT / norm;
  const dirY = 1 / norm;

  const drops = Array.from({ length: DROP_COUNT }, (_, i) => {
    // Jumlah siklus jatuh per loop HARUS bilangan bulat agar seamless
    const cycles = 14 + Math.floor(random(`rain-k-${i}`) * 8); // 14..21
    const phase = random(`rain-p-${i}`);
    const progress = (((frame * cycles) / durationInFrames + phase) % 1 + 1) % 1;

    const len = 26 + random(`rain-l-${i}`) * 38;
    const travel = HEIGHT + len + 40;
    // Titik awal tersebar; digeser ke kanan agar tetes miring tetap memenuhi kaca
    const x0 =
      280 * S + random(`rain-x-${i}`) * (540 * S + SLANT * HEIGHT * S);
    const headD = progress * travel;

    const hx = x0 + dirX * headD;
    const hy = TOP * S + dirY * headD;
    const tx = hx - dirX * len;
    const ty = hy - dirY * len;

    return {
      key: i,
      x1: tx,
      y1: ty,
      x2: hx,
      y2: hy,
      width: 1.2 + random(`rain-w-${i}`) * 1.6,
      opacity: 0.16 + random(`rain-o-${i}`) * 0.26,
    };
  });

  return (
    <AbsoluteFill name="Rain layer" style={{ pointerEvents: "none" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <clipPath id="glass">
            <polygon points={GLASS_POINTS} />
          </clipPath>
          <linearGradient id="streak" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#cfe0ff" stopOpacity="0" />
            <stop offset="1" stopColor="#eaf2ff" stopOpacity="1" />
          </linearGradient>
        </defs>
        <g clipPath="url(#glass)">
          {drops.map((d) => (
            <line
              key={d.key}
              x1={d.x1}
              y1={d.y1}
              x2={d.x2}
              y2={d.y2}
              stroke="#d8e6ff"
              strokeWidth={d.width}
              strokeLinecap="round"
              opacity={d.opacity}
            />
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
