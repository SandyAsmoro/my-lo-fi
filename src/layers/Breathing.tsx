import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// Ilustrasi asli 1672x941 -> kanvas 1920x1080
const S = 1920 / 1672;
const TAU = Math.PI * 2;

// Jumlah tarikan napas per loop (HARUS bilangan bulat agar seamless).
// 4 napas / 15 detik = satu napas tiap ~3,75 detik.
const BREATHS = 4;
// Seberapa besar badan mengembang (0.018 = 1,8% ke arah vertikal)
const EXPAND_Y = 0.018;
const EXPAND_X = 0.008;

// Titik tumpu: dasar badan Momo (tidak bergerak), koordinat ilustrasi
const ANCHOR_X = 1000 * S;
const ANCHOR_Y = 790 * S;

// Kontur Momo + margin ~14px (koordinat ilustrasi)
const CAT: [number, number][] = [
  [440, 785],
  [430, 740],
  [428, 670],
  [430, 600],
  [418, 535],
  [414, 480],
  [500, 476],
  [600, 450],
  [690, 404],
  [775, 350],
  [835, 430],
  [858, 462],
  [930, 468],
  [955, 474],
  [1050, 458],
  [1140, 448],
  [1225, 458],
  [1295, 500],
  [1337, 598],
  [1367, 670],
  [1388, 722],
  [1393, 765],
  [1393, 785],
];

const POINTS = CAT.map(([x, y]) => `${x * S},${y * S}`).join(" ");

// Mask dengan tepi lembut (blur) supaya sambungan ke background tidak terlihat
const MASK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><defs><filter id="b" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="6"/></filter></defs><polygon points="${POINTS}" fill="#000" filter="url(#b)"/></svg>`;
const MASK_URL = `url("data:image/svg+xml;utf8,${encodeURIComponent(MASK_SVG)}")`;

export const Breathing: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = frame / durationInFrames;

  // 0 (hembus) -> 1 (tarik napas), halus, periodik
  const breath = 0.5 - 0.5 * Math.cos(TAU * BREATHS * t);
  const scaleX = 1 + EXPAND_X * breath;
  const scaleY = 1 + EXPAND_Y * breath;

  return (
    <AbsoluteFill
      name="Breathing layer"
      style={{
        pointerEvents: "none",
        maskImage: MASK_URL,
        WebkitMaskImage: MASK_URL,
        maskSize: "1920px 1080px",
        WebkitMaskSize: "1920px 1080px",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    >
      <AbsoluteFill
        style={{
          transformOrigin: `${ANCHOR_X}px ${ANCHOR_Y}px`,
          scale: `${scaleX} ${scaleY}`,
        }}
      >
        <Img
          src={staticFile("cozy-cat-bedroom.png")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
