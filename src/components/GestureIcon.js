import React from "react";
import Svg, { Circle, Path } from "react-native-svg";

// Draws a small illustration of each mirror gesture, using fingertips (filled
// dots) and arrows so the motion can be understood at a glance.
export default function GestureIcon({ name, size = 44, color = "white" }) {
  const stroke = {
    stroke: color,
    strokeWidth: 2.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      {/* Double tap: one fingertip with two ripples spreading out from it. */}
      {name === "doubleTap" && (
        <>
          <Circle cx={24} cy={24} r={5.5} fill={color} />
          <Circle cx={24} cy={24} r={12} {...stroke} />
          <Circle cx={24} cy={24} r={19} {...stroke} opacity={0.5} />
        </>
      )}

      {/* Zoom: two fingertips moving apart along a diagonal. */}
      {name === "zoom" && (
        <>
          <Circle cx={18} cy={30} r={5} fill={color} />
          <Circle cx={30} cy={18} r={5} fill={color} />
          <Path d="M12 36 L5 43 M5 35 L5 43 L13 43" {...stroke} />
          <Path d="M36 12 L43 5 M35 5 L43 5 L43 13" {...stroke} />
        </>
      )}

      {/* Brightness: two fingertips side by side sliding up or down together. */}
      {name === "brightness" && (
        <>
          <Circle cx={17} cy={24} r={5} fill={color} />
          <Circle cx={31} cy={24} r={5} fill={color} />
          <Path d="M24 14 L24 4 M18 10 L24 4 L30 10" {...stroke} />
          <Path d="M24 34 L24 44 M18 38 L24 44 L30 38" {...stroke} />
        </>
      )}
    </Svg>
  );
}
