import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(frame, [0, fps], [30, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f172a",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "sans-serif",
        color: "#f8fafc",
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${translateY}px)`,
          textAlign: "center",
          padding: "40px",
        }}
      >
        <h1 style={{ fontSize: 64, margin: 0, color: "#38bdf8" }}>
          Remotion Cloud Studio
        </h1>
        <p style={{ fontSize: 32, marginTop: 20, color: "#cbd5e1" }}>
          أول مشهد تجريبي جاهز للرندرة على GitHub Actions
        </p>
      </div>
    </AbsoluteFill>
  );
};
