import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "#/lib/utils";

// ── Scroll reveal ────────────────────────────────────────────────────────────
// Fade + rise as the element scrolls into view. With reduced motion it appears at once. `initial` stays the same either
// way, because the server cannot know the preference and a different first render breaks hydration.

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={reduced ? { duration: 0 } : { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── Draw-on primitive ────────────────────────────────────────────────────────
// A path that "draws itself" when scrolled into view.

function DrawPath({
  d,
  delay = 0,
  duration = 0.9,
  strokeWidth = 3,
  className,
}: {
  d: string;
  delay?: number;
  duration?: number;
  strokeWidth?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={reduced ? { duration: 0 } : { duration, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

// ── Decorative hand-drawn accents ────────────────────────────────────────────

/** Wavy marker underline that draws on when seen. Place absolutely under a word. */
export function SketchUnderline({
  className,
  delay = 0.15,
  strokeWidth = 4,
}: {
  className?: string;
  delay?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 200 14"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={cn("text-brand", className)}
    >
      <DrawPath d="M3 9C36 3 64 11 98 6c30-4 64 6 99 1" delay={delay} duration={0.8} strokeWidth={strokeWidth} />
    </svg>
  );
}

/** Loose hand-drawn ellipse to circle a word. */
export function SketchCircle({ className, delay = 0.2 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 220 90" fill="none" aria-hidden="true" className={cn("text-brand", className)}>
      <DrawPath
        d="M128 7c-40-6-92-2-112 18-18 18-6 41 30 51 39 11 110 9 150-9 30-14 26-40-8-54-20-8-46-11-70-11"
        delay={delay}
        duration={1}
        strokeWidth={3}
      />
    </svg>
  );
}

/** Four-point hand-drawn sparkle. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("text-brand", className)}>
      <path d="M12 2c1 6 3 8 9 10-6 2-8 4-9 10-1-6-3-8-9-10 6-2 8-4 9-10Z" fill="currentColor" opacity="0.9" />
    </svg>
  );
}

/** Rough rectangular frame (two slightly offset strokes for a sketched look). */
export function SketchFrame({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={cn("text-brand/30", className)}
    >
      <path
        d="M4 6c24-2 60-3 92 0 2 26 2 60 0 88-30 2-66 2-92 0-2-28-2-60 0-88Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Hand-drawn check tick. */
export function SketchCheck({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("text-brand", className)}>
      <path
        d="M4 13c3 2 5 4 7 7C13 12 17 6 22 3"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hand-drawn rocket. */
export function IconRocket({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("text-brand", className)}
    >
      <path d="M24 4c8 4 12 12 12 22l-6 6H18l-6-6C12 16 16 8 24 4Z" />
      <circle cx="24" cy="19" r="4" />
      <path d="M18 32l-5 9 9-4m9-5 5 9-9-4" />
    </svg>
  );
}
