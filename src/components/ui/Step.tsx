"use client";

import { motion } from "motion/react";
import { useStepVisible } from "@/lib/store";

type Props = {
  n?: number;
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  style?: React.CSSProperties;
};

/**
 * Content that appears at step `n` in progressive reveal mode.
 * Space is reserved so layouts never jump.
 */
export default function Step({ n = 0, children, className, delay = 0, y = 18, x = 0, style }: Props) {
  const visible = useStepVisible(n);
  return (
    <motion.div
      className={className}
      style={{ ...style, pointerEvents: visible ? undefined : "none" }}
      initial={{ opacity: 0, y, x }}
      animate={visible ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y, x }}
      transition={{ duration: 0.55, delay: visible ? delay : 0, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden={!visible}
    >
      {children}
    </motion.div>
  );
}
