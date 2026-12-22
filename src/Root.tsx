import { Composition } from "remotion";
import { CozyCatLoop } from "./CozyCatLoop";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="CozyCatLoop"
      component={CozyCatLoop}
      durationInFrames={450}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
