"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Slides content in horizontally the first time it enters the viewport. */
export function Reveal({
  children,
  from = "right",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  from?: "left" | "right" | "up";
  delay?: number;
  className?: string;
}) {
  const initial =
    from === "up" ? { opacity: 0, y: 40 } : { opacity: 0, x: from === "left" ? -80 : 80 };
  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Splits a headline into words that slide up one after another. */
export function SplitWords({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.9, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}
