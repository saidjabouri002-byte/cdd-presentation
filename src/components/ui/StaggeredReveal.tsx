"use client";

import { motion, type Variants } from "motion/react";

const container = (stagger: number, delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export function StaggeredReveal({
  children,
  className,
  stagger = 0.09,
  delay = 0.15,
  show = true,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  show?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      variants={container(stagger, delay)}
      initial="hidden"
      animate={show ? "show" : "hidden"}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  style,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}) {
  return (
    <motion.div className={className} style={style} variants={staggerItem} onClick={onClick}>
      {children}
    </motion.div>
  );
}
