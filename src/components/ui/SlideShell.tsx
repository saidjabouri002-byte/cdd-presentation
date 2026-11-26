"use client";

import { motion } from "motion/react";
import { CHAPTERS, chapterOf } from "@/content/chapters";
import AnimatedHeading from "./AnimatedHeading";
import { ClickNowLogo, CddLogo } from "./Logo";
import { useSlide } from "@/lib/store";

export function SlideHeader() {
  const { number } = useSlide();
  const current = chapterOf(number);
  return (
    <div className="flex h-[54px] items-center justify-between">
      <div className="flex items-center gap-4">
        <CddLogo height={30} />
        <span className="h-7 w-px bg-[#0b3a80]/20" />
        <ClickNowLogo height={30} />
      </div>
      <nav className="flex items-center gap-1.5">
        {CHAPTERS.map((c) => {
          const active = c.id === current.id;
          return (
            <span
              key={c.id}
              className={`rounded-full px-3 py-1 text-[12px] font-bold transition-colors ${
                active ? "bg-brand text-white shadow-[0_6px_16px_-6px_rgba(0,120,232,.7)]" : "bg-white/70 text-[#7b8aa3]"
              }`}
            >
              {String(c.id).padStart(2, "0")} · {c.label}
            </span>
          );
        })}
      </nav>
    </div>
  );
}

export default function SlideShell({
  kicker,
  title,
  subtitle,
  children,
  titleClass = "text-[46px] leading-[1.08]",
  align = "left",
  className = "",
}: {
  /** @deprecated the slide number now comes from the deck position */
  number?: number;
  kicker?: string;
  title: string;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  titleClass?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const { number } = useSlide();
  return (
    <div className={`flex h-full w-full flex-col px-14 pb-12 pt-7 ${className}`}>
      <SlideHeader />
      <div className={`mt-4 ${align === "center" ? "text-center" : ""}`}>
        {kicker && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={`mb-2 flex items-center gap-2 ${align === "center" ? "justify-center" : ""}`}
          >
            <span className="rounded-md bg-brand px-2 py-0.5 text-[13px] font-extrabold text-white">
              {String(number).padStart(2, "0")}
            </span>
            <span className="text-[15px] font-bold uppercase tracking-[0.14em] text-brand">{kicker}</span>
          </motion.div>
        )}
        <AnimatedHeading text={title} className={titleClass} />
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className={`mt-2 max-w-[1100px] text-[21px] font-medium leading-snug text-muted ${align === "center" ? "mx-auto" : ""}`}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
      <div className="relative mt-5 min-h-0 flex-1">{children}</div>
    </div>
  );
}

export function Disclaimer({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-[13px] font-semibold text-amber-800 ring-1 ring-amber-200 ${className}`}>
      <span className="grid h-4 w-4 place-items-center rounded-full bg-amber-400 text-[10px] font-black text-white">i</span>
      {children}
    </div>
  );
}
