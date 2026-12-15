"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { useRef, useState } from "react";

// Motion constants extracted from the original site's design system.
export const EASE = [0.16, 1, 0.3, 1] as const;
export const SPRING = { type: "spring", stiffness: 300, damping: 28 } as const;
export const SOFT_SPRING = { type: "spring", stiffness: 420, damping: 22 } as const;
export const VIEWPORT = {
  once: true,
  amount: "some",
  margin: "160px 0px 160px 0px",
} as const;

const riseVariants = (delay: number): Variants => ({
  hidden: { opacity: 1, y: 12, scale: 0.99 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: delay ? { ...SPRING, delay } : SPRING,
  },
});

const staggerVariants = (stagger: number, delay: number): Variants => ({
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

// Passthrough props used by the wrappers (avoids conflicts with Motion's event types).
type ExtraProps = {
  role?: string;
  tabIndex?: number;
  id?: string;
  "aria-label"?: string;
};

/** Scroll-reveal block: rises 12px + settles with a spring when scrolled into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
} & ExtraProps) {
  return (
    <motion.div className={className} variants={riseVariants(delay)} {...rest}>
      {children}
    </motion.div>
  );
}

/** Parent reveal: propagates hidden/visible to nested <Reveal> children with a stagger. */
export function Stagger({
  children,
  className,
  stagger = 0.05,
  delay = 0,
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
} & ExtraProps) {
  return (
    <motion.div
      className={className}
      variants={staggerVariants(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Pointer-follow magnetic wrapper (buttons, cards). Disabled for touch / reduced motion. */
export function Magnetic({
  children,
  className,
  strength = 0.28,
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
} & ExtraProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos({
      x: (e.clientX - (r.left + r.width / 2)) * strength,
      y: (e.clientY - (r.top + r.height / 2)) * strength,
    });
  };
  const onLeave = () => setPos({ x: 0, y: 0 });

  return (
    <motion.span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      animate={reduced ? undefined : pos}
      transition={SOFT_SPRING}
      className={`inline-block${className ? ` ${className}` : ""}`}
      {...rest}
    >
      {children}
    </motion.span>
  );
}
