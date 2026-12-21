import { useMemo } from "react";
import { useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import type { PointerEvent } from "react";

const query = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export function useTilt(max = 8) {
  const enabled = useMemo(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
    [],
  );
  const spring = { stiffness: 220, damping: 22, mass: 0.5 };
  const rotateX = useSpring(useMotionValue(0), spring);
  const rotateY = useSpring(useMotionValue(0), spring);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useSpring(useMotionValue(0), { stiffness: 200, damping: 26 });
  const background = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgb(255 255 255 / 0.4), transparent 58%)`;

  const handlers = {
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType !== "mouse") return;
      const rect = event.currentTarget.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      rotateY.set((px - 0.5) * 2 * max);
      rotateX.set(-(py - 0.5) * 2 * max);
      glareX.set(px * 100);
      glareY.set(py * 100);
      glareOpacity.set(1);
    },
    onPointerLeave: () => {
      rotateX.set(0);
      rotateY.set(0);
      glareOpacity.set(0);
    },
  };

  return {
    enabled,
    handlers,
    style: { rotateX, rotateY, transformPerspective: 900 },
    glareStyle: { background, opacity: glareOpacity },
  };
}
