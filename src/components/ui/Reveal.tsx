"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li";
};

const transition = (delay: number) => ({ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const });

/** Fades and lifts its children into view once, when scrolled into the viewport. */
export function Reveal({ children, delay = 0, y = 24, className, as = "div" }: RevealProps) {
  const shared = {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: transition(delay),
    className,
  };
  return as === "li" ? <motion.li {...shared}>{children}</motion.li> : <motion.div {...shared}>{children}</motion.div>;
}
