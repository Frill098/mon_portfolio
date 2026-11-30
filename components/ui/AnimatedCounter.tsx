"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { SPRING_EASE } from "@/lib/constants";

interface AnimatedCounterProps {
  value: string;
  className?: string;
}

const COUNT_DURATION_S = 1.6;

// Sépare « 15+ » en { prefix: "", target: 15, suffix: "+" } ; null si la valeur n'est pas numérique
function parseValue(value: string): { prefix: string; target: number; suffix: string } | null {
  const match = value.match(/^(\D*)(\d+)(.*)$/);
  if (!match) return null;
  return { prefix: match[1], target: Number(match[2]), suffix: match[3] };
}

// Compte de 0 jusqu'à la valeur quand le chiffre entre à l'écran
export function AnimatedCounter({ value, className }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();
  const parsed = parseValue(value);
  const target = parsed?.target;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (target === undefined || !isInView) return;
    if (prefersReducedMotion) {
      setCurrent(target);
      return;
    }
    const controls = animate(0, target, {
      duration: COUNT_DURATION_S,
      ease: SPRING_EASE,
      onUpdate: (latest) => setCurrent(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, prefersReducedMotion, target]);

  if (!parsed) return <span className={className}>{value}</span>;

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`} aria-label={value}>
      {parsed.prefix}
      {current}
      {parsed.suffix}
    </span>
  );
}
