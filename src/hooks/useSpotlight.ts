import { useRef, type MouseEvent } from "react";

/**
 * Tracks the cursor position over an element as CSS vars (--mx/--my)
 * so the `spotlight` utility can render a cursor-following glow.
 * Pair with className "spotlight" on the same element.
 */
export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const onMouseMove = (e: MouseEvent<T>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
  return { ref, onMouseMove };
}
