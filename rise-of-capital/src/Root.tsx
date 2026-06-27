import "./index.css";
import { Composition } from "remotion";
import { RiseOfCapital, TOTAL_FRAMES } from "./Video";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="RiseOfCapital"
      component={RiseOfCapital}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
