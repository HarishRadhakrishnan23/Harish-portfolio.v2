import { useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "framer-motion";
import type { MouseEvent } from "react";

export function useTilt(maxDeg = 8) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const sx = useSpring(x, { stiffness: 200, damping: 18 });
  const sy = useSpring(y, { stiffness: 200, damping: 18 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [maxDeg, -maxDeg]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-maxDeg, maxDeg]);

  function onMouseMove(e: MouseEvent<HTMLElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return {
    style: reduce ? {} : { rotateX, rotateY, transformPerspective: 1000 },
    onMouseMove,
    onMouseLeave,
  };
}
