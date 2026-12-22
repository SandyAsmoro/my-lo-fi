import { AbsoluteFill, Img, staticFile } from "remotion";
import { Rain } from "./layers/Rain";
import { Dust } from "./layers/Dust";
import { Snore } from "./layers/Snore";
import { Breathing } from "./layers/Breathing";
import { Radio } from "./layers/Radio";

export const CozyCatLoop: React.FC = () => {
  return (
    <AbsoluteFill name="Scene" style={{ backgroundColor: "#1a1226" }}>
      <Img
        name="Background"
        src={staticFile("cozy-cat-bedroom.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      <Breathing />
      <Rain />
      <Radio />
      <Dust />
      <Snore />
    </AbsoluteFill>
  );
};
