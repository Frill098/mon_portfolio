"use client";

import { useEffect, useRef } from "react";

const TRAIL_LENGTH = 14;
const RING_EASE = 0.18;
const TRAIL_EASE = 0.42;
const INTERACTIVE_SELECTOR = "a, button, [role='button'], input, textarea, select, label";

// Curseur rémanent : un anneau qui suit avec inertie et une traînée de points
// qui s'estompe. Désactivé sur écran tactile et si l'utilisateur réduit les animations.
export function CursorTrail() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reducedMotion) return;

    const target = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    const trail = Array.from({ length: TRAIL_LENGTH }, () => ({ x: -100, y: -100 }));
    let isHoveringInteractive = false;
    let isVisible = false;
    let frameId = 0;

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      isHoveringInteractive = !!(e.target as Element | null)?.closest?.(INTERACTIVE_SELECTOR);
      if (!isVisible) {
        isVisible = true;
        ring.x = target.x;
        ring.y = target.y;
        trail.forEach((p) => { p.x = target.x; p.y = target.y; });
      }
    };
    const onLeave = () => { isVisible = false; };

    const render = () => {
      ring.x += (target.x - ring.x) * RING_EASE;
      ring.y += (target.y - ring.y) * RING_EASE;

      // Chaque point suit le précédent : la traînée « s'étire » derrière le curseur
      let leader = target;
      trail.forEach((point) => {
        point.x += (leader.x - point.x) * TRAIL_EASE;
        point.y += (leader.y - point.y) * TRAIL_EASE;
        leader = point;
      });

      const ringEl = ringRef.current;
      if (ringEl) {
        const scale = isHoveringInteractive ? 1.8 : 1;
        ringEl.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${scale})`;
        ringEl.style.opacity = isVisible ? "1" : "0";
      }
      dotsRef.current.forEach((dot, i) => {
        const point = trail[i];
        const scale = 1 - i / TRAIL_LENGTH;
        dot.style.transform = `translate3d(${point.x}px, ${point.y}px, 0) translate(-50%, -50%) scale(${scale})`;
        dot.style.opacity = isVisible ? String(0.55 * scale) : "0";
      });

      frameId = requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    frameId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[120] hidden [@media(hover:hover)_and_(pointer:fine)]:block motion-reduce:!hidden">
      {Array.from({ length: TRAIL_LENGTH }, (_, i) => (
        <div
          key={i}
          ref={(el) => { if (el) dotsRef.current[i] = el; }}
          className="absolute left-0 top-0 h-2 w-2 rounded-full bg-violet-500 opacity-0 will-change-transform"
        />
      ))}
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-8 w-8 rounded-full border-2 border-violet-500/70 opacity-0 will-change-transform dark:border-violet-400/70"
      />
    </div>
  );
}
