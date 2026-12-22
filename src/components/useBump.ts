import { useEffect, useRef } from "react";
import { useAnimationControls, useReducedMotion } from "framer-motion";

/** Micro-rebote (scale 1 → 1.18 → 1) cada vez que `value` aumenta. */
export function useBump(value: number) {
  const controls = useAnimationControls();
  const reduce = useReducedMotion();
  const previous = useRef(value);

  useEffect(() => {
    if (value > previous.current && !reduce) {
      controls.start({ scale: [1, 1.18, 1], transition: { duration: 0.28, ease: [0.23, 1, 0.32, 1] } });
    }
    previous.current = value;
  }, [value, reduce, controls]);

  return controls;
}
