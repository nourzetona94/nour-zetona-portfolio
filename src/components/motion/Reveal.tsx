"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "start" | "none";
  dir?: "ltr" | "rtl";
}

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  dir = "ltr",
}: RevealProps) {
  const initialOffset =
    direction === "up"
      ? { y: 16, x: 0 }
      : direction === "start"
        ? { x: dir === "rtl" ? 16 : -16, y: 0 }
        : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
