import type { CSSProperties, ReactNode } from "react";

interface TopographyProps {
  color?: string;
  lightMode?: boolean;
  opacity?: number;
  lineCount?: number;
  lineWidth?: number;
  elevation?: number;
  foreground?: number;
  tilt?: number;
  speed?: number;
  direction?: "forward" | "backward" | "left" | "right";
  glow?: number;
  depthOfField?: number;
  fog?: number;
  hoverEffect?: "lift" | "trace" | "light";
  clickEffect?: "pulse" | "peak" | "none";
  className?: string;
  style?: CSSProperties;
}

declare function Topography(props: TopographyProps): ReactNode;
export default Topography;
