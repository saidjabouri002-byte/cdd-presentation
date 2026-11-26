"use client";

import { motion } from "motion/react";
import { Fragment } from "react";

/**
 * Animated heading. Wrap words in **double asterisks** to highlight them in brand blue.
 * Use "\n" to force a line break.
 */
export default function AnimatedHeading({
  text,
  className = "",
  delay = 0.05,
  as = "h2",
  highlightClass = "text-gradient",
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3";
  highlightClass?: string;
}) {
  const lines = text.split("\n");
  let wordIndex = 0;
  const Tag = motion[as];
  return (
    <Tag className={`font-extrabold tracking-[-0.025em] text-ink ${className}`}>
      {lines.map((line, li) => {
        const parts = line.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
        return (
          <Fragment key={li}>
            {parts.map((part, pi) => {
              const hl = part.startsWith("**");
              const clean = hl ? part.slice(2, -2) : part;
              const words = clean.split(/(\s+)/);
              return words.map((w, wi) => {
                if (/^\s+$/.test(w) || w === "") return <Fragment key={`${pi}-${wi}`}>{w}</Fragment>;
                const i = wordIndex++;
                return (
                  <span key={`${pi}-${wi}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                    <motion.span
                      className={`inline-block ${hl ? highlightClass : ""}`}
                      initial={{ y: "105%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{ duration: 0.6, delay: delay + i * 0.035, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {w}
                    </motion.span>
                  </span>
                );
              });
            })}
            {li < lines.length - 1 && <br />}
          </Fragment>
        );
      })}
    </Tag>
  );
}
