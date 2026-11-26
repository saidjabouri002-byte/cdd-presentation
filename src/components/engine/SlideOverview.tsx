"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { SLIDES } from "@/slides";
import { chapterOf } from "@/content/chapters";

export default function SlideOverview({
  open,
  current,
  onClose,
  onSelect,
}: {
  open: boolean;
  current: number;
  onClose: () => void;
  onSelect: (i: number) => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 overflow-y-auto bg-[#071d49]/70 p-6 backdrop-blur-md md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-no-nav
        >
          <div className="mx-auto max-w-[1400px]" onClick={(e) => e.stopPropagation()}>
            <div className="mb-6 flex items-center justify-between text-white">
              <div>
                <div className="text-sm font-bold uppercase tracking-[0.2em] text-[#8cc4ff]">Vue d’ensemble</div>
                <div className="text-2xl font-extrabold">Système d’acquisition client — {SLIDES.length} slides</div>
              </div>
              <button
                onClick={onClose}
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
                aria-label="Fermer la vue d’ensemble"
              >
                <X />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {SLIDES.map((s, i) => {
                const ch = chapterOf(i + 1);
                const active = i === current;
                return (
                  <motion.button
                    key={s.key}
                    onClick={() => onSelect(i)}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.02 }}
                    className={`group relative aspect-[16/8] overflow-hidden rounded-2xl p-4 text-left transition ${
                      active
                        ? "bg-white ring-4 ring-[#3aa0ff]"
                        : "bg-gradient-to-br from-white to-[#e4f0fd] hover:-translate-y-1 hover:ring-2 hover:ring-[#3aa0ff]/60"
                    }`}
                  >
                    <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#0078e8]/10 blur-xl" />
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#0078e8] px-1.5 py-0.5 text-[12px] font-extrabold text-white">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#5b6b86]">{ch.label}</span>
                    </div>
                    <div className="mt-2 line-clamp-3 text-[14px] font-extrabold leading-snug text-[#172033]">{s.title}</div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
