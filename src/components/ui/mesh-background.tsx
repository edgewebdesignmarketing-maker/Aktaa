"use client";

import { MeshGradient } from "@paper-design/shaders-react";
import { useReducedMotion } from "motion/react";
import { useState } from "react";

function readMeshColors() {
  const styles = getComputedStyle(document.documentElement);
  return [1, 2, 3, 4].map((n) => styles.getPropertyValue(`--color-mesh-${n}`).trim());
}

/** Animated hero background. Client only: it reads its colours from the CSS tokens. */
export default function MeshBackground() {
  const reduce = useReducedMotion();
  const [colors] = useState(readMeshColors);

  return (
    <MeshGradient
      aria-hidden="true"
      className="absolute inset-0 size-full"
      colors={colors}
      speed={reduce ? 0 : 0.3}
      distortion={0.8}
      swirl={0.35}
      maxPixelCount={1280 * 720}
    />
  );
}
