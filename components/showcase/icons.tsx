"use client";

import { motion, type Variants } from "motion/react";

const base = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const spring = { type: "spring" as const, stiffness: 420, damping: 18 };

export function ArrowIcon({ dir = 1 }: { dir?: 1 | -1 }) {
  const shaft: Variants = { rest: { x: 0 }, hover: { x: 3 * dir, transition: spring }, tap: { x: 6 * dir, transition: spring } };
  const head: Variants = { rest: { x: 0 }, hover: { x: 4 * dir, transition: spring }, tap: { x: 8 * dir, transition: spring } };
  return (
    <svg {...base} style={{ transform: dir === -1 ? "scaleX(-1)" : undefined }}>
      <motion.path d="M5 12h14" variants={shaft} />
      <motion.path d="m12 5 7 7-7 7" variants={head} />
    </svg>
  );
}

export function BagIcon() {
  const bag: Variants = {
    rest: { rotate: 0, y: 0 },
    hover: { rotate: [0, -10, 8, -4, 0], transition: { duration: 0.5 } },
    tap: { y: 2, scale: 0.9, transition: spring },
  };
  const handle: Variants = { rest: { y: 0 }, hover: { y: -1.5, transition: spring }, tap: { y: 0 } };
  return (
    <motion.svg {...base} variants={bag} style={{ originY: 0.2 }}>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <motion.path d="M16 10a4 4 0 0 1-8 0" variants={handle} />
    </motion.svg>
  );
}

export function PlusIcon() {
  const v: Variants = { rest: { rotate: 0 }, hover: { rotate: 90, transition: spring }, tap: { rotate: 180, scale: 0.8, transition: spring } };
  return (
    <motion.svg {...base} variants={v}>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </motion.svg>
  );
}

export function CheckIcon({ on }: { on: boolean }) {
  return (
    <svg {...base} width={12} height={12} strokeWidth={3}>
      <motion.path
        d="M20 6 9 17l-5-5"
        initial={false}
        animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
        transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
      />
    </svg>
  );
}

export function SproutIcon() {
  const leaf: Variants = { rest: { rotate: 0 }, hover: { rotate: [0, -14, 10, 0], transition: { duration: 0.6 } }, tap: { scale: 0.85 } };
  return (
    <motion.svg {...base} variants={leaf} style={{ originY: 1 }}>
      <path d="M7 20h10" />
      <path d="M10 20c5.5-2.5.8-6.4 3-10" />
      <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
      <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
    </motion.svg>
  );
}

export function ArrowUpRightIcon({ size = 16 }: { size?: number }) {
  const v: Variants = {
    rest: { x: 0, y: 0 },
    hover: { x: 2, y: -2, transition: spring },
    tap: { x: 4, y: -4, transition: spring },
  };
  return (
    <motion.svg {...base} width={size} height={size} variants={v}>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </motion.svg>
  );
}

export function PinIcon() {
  const v: Variants = { rest: { y: 0 }, hover: { y: [0, -4, 0], transition: { duration: 0.5 } }, tap: { scale: 0.85 } };
  return (
    <motion.svg {...base} width={14} height={14} variants={v}>
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </motion.svg>
  );
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 0c.6 5.6 3.4 8.4 9 9-5.6.6-8.4 3.4-9 9-.6-5.6-3.4-8.4-9-9 5.6-.6 8.4-3.4 9-9Z" transform="translate(0 3)" />
    </svg>
  );
}
