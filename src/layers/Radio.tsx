import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const S = 1920 / 1672;
const TAU = Math.PI * 2;

// Ketukan per loop (bilangan bulat). 20 ketukan / 15 detik = 80 BPM (tempo lo-fi)
const BEATS = 20;

// Area layar display radio (koordinat ilustrasi)
const DISP = { x: 1393, y: 473, w: 96, h: 24 };
// Pusat speaker radio (koordinat ilustrasi)
const SPK = { x: 1340, y: 512, w: 80, h: 90 };
// Titik keluarnya not musik
const NOTE_X = 1335 * S;
const NOTE_Y = 465 * S;

const NOTE_CYCLE = 150; // 5 detik; 450 / 150 = 3 siklus -> seamless
const NOTES = [
  { offset: 0, kind: 0, color: "#fff4d9", sway: 0 },
  { offset: 37.5, kind: 1, color: "#ffd9a0", sway: 0.25 },
  { offset: 75, kind: 0, color: "#ffe6f0", sway: 0.5 },
  { offset: 112.5, kind: 1, color: "#fff4d9", sway: 0.75 },
];

// Bar equalizer: m = frekuensi (siklus bulat per loop), p = fase
const BARS = [
  { m: 20, p: 0.0 },
  { m: 30, p: 0.3 },
  { m: 40, p: 0.65 },
  { m: 20, p: 0.5 },
  { m: 50, p: 0.15 },
  { m: 30, p: 0.8 },
  { m: 40, p: 0.4 },
  { m: 60, p: 0.9 },
];

const Note: React.FC<{ kind: number; color: string; size: number }> = ({ kind, color, size }) => {
  const outline = { stroke: "#2a2250", strokeOpacity: 0.55, strokeWidth: 7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" style={{ overflow: "visible" }}>
      {kind === 0 ? (
        <>
          <g fill="none" {...outline}>
            <path d="M30 46 L30 8 C38 16 48 20 46 34" />
            <ellipse cx="20" cy="48" rx="11" ry="8" transform="rotate(-20 20 48)" fill="#2a2250" fillOpacity={0.55} />
          </g>
          <path d="M30 46 L30 8 C38 16 48 20 46 34" fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" />
          <ellipse cx="20" cy="48" rx="11" ry="8" transform="rotate(-20 20 48)" fill={color} />
        </>
      ) : (
        <>
          <g fill="none" {...outline}>
            <path d="M24 48 L24 14 L52 8 L52 42" />
            <ellipse cx="14" cy="50" rx="10" ry="7.5" transform="rotate(-20 14 50)" fill="#2a2250" fillOpacity={0.55} />
            <ellipse cx="42" cy="44" rx="10" ry="7.5" transform="rotate(-20 42 44)" fill="#2a2250" fillOpacity={0.55} />
          </g>
          <path d="M24 48 L24 14 L52 8 L52 42" fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="14" cy="50" rx="10" ry="7.5" transform="rotate(-20 14 50)" fill={color} />
          <ellipse cx="42" cy="44" rx="10" ry="7.5" transform="rotate(-20 42 44)" fill={color} />
        </>
      )}
    </svg>
  );
};

export const Radio: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = frame / durationInFrames;

  // Denyut ketukan: tajam di awal tiap beat, lalu meluruh
  const beat = Math.pow(0.5 + 0.5 * Math.cos(TAU * BEATS * t), 3);

  return (
    <AbsoluteFill name="Radio layer" style={{ pointerEvents: "none" }}>
      {/* Cahaya hangat speaker berdenyut mengikuti ketukan */}
      <div
        style={{
          position: "absolute",
          left: (SPK.x - SPK.w * 0.9) * S,
          top: (SPK.y - SPK.h * 0.9) * S,
          width: SPK.w * 1.8 * S,
          height: SPK.h * 1.8 * S,
          borderRadius: "50%",
          background:
            "radial-gradient(closest-side, rgba(255, 200, 120, 0.9), rgba(255, 170, 90, 0.35) 55%, rgba(255, 170, 90, 0) 100%)",
          opacity: 0.12 + 0.38 * beat,
          mixBlendMode: "screen",
          scale: String(0.95 + 0.1 * beat),
        }}
      />

      {/* Display radio: equalizer menari */}
      <div
        style={{
          position: "absolute",
          left: DISP.x * S,
          top: DISP.y * S,
          width: DISP.w * S,
          height: DISP.h * S,
          backgroundColor: "rgba(58, 34, 22, 0.88)",
          borderRadius: 4,
          boxShadow: "0 0 14px rgba(255, 190, 100, 0.55)",
          overflow: "hidden",
        }}
      >
        {BARS.map((b, i) => {
          const wave = 0.5 + 0.5 * Math.sin(TAU * (b.m * t + b.p));
          const h = Math.min(1, 0.14 + 0.56 * wave + 0.3 * beat);
          const slot = (DISP.w * S - 12) / BARS.length;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                bottom: 3,
                left: 6 + i * slot,
                width: slot - 4,
                height: h * (DISP.h * S - 6),
                borderRadius: 2,
                background: "linear-gradient(to top, #ff9a3c, #fff0b0)",
                boxShadow: "0 0 6px rgba(255, 200, 110, 0.9)",
              }}
            />
          );
        })}
      </div>

      {/* Not musik keluar dari speaker */}
      {NOTES.map((n, i) => {
        const local = (frame + n.offset) % NOTE_CYCLE;
        const p = local / NOTE_CYCLE;
        const ease = Easing.out(Easing.quad)(p);

        const x = NOTE_X - ease * 140 + Math.sin(TAU * (p * 1.5 + n.sway)) * 20;
        const y = NOTE_Y - ease * 200;
        const opacity = interpolate(local, [0, 18, 100, NOTE_CYCLE], [0, 0.95, 0.85, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const scale = interpolate(local, [0, NOTE_CYCLE], [0.55, 1.1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        const rotate = Math.sin(TAU * (p + n.sway)) * 14;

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
              filter: "drop-shadow(0 0 9px rgba(255, 233, 180, 0.6))",
            }}
          >
            <Note kind={n.kind} color={n.color} size={64} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
