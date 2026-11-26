"use client";

import { AnimatePresence, motion } from "motion/react";
import { Clock, MessageCircleQuestion, ArrowRight, X } from "lucide-react";
import { NOTES_BY_KEY } from "@/content/notes";
import { SLIDES } from "@/slides";

export default function NotesPanel({ open, index, onClose }: { open: boolean; index: number; onClose: () => void }) {
  const note = NOTES_BY_KEY[SLIDES[index]?.key];
  return (
    <AnimatePresence>
      {open && note && (
        <motion.aside
          data-no-nav
          initial={{ x: 420, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 420, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
          className="thin-scroll fixed bottom-16 right-3 top-3 z-40 w-[380px] max-w-[92vw] overflow-y-auto rounded-2xl bg-[#071d49]/95 p-5 text-white shadow-2xl backdrop-blur-xl"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8cc4ff]">
                Notes · Slide {String(index + 1).padStart(2, "0")}
              </div>
              <div className="mt-1 text-[16px] font-extrabold leading-snug">{SLIDES[index].title}</div>
            </div>
            <button onClick={onClose} className="rounded-lg p-1 hover:bg-white/10" aria-label="Fermer les notes">
              <X size={18} />
            </button>
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[12px] font-bold">
            <Clock size={13} /> {note.duration}
          </div>
          <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-white/90">
            {note.points.map((p, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#3aa0ff]" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          {note.question && (
            <div className="mt-4 rounded-xl bg-[#0078e8]/25 p-3 text-[14px]">
              <div className="mb-1 flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#8cc4ff]">
                <MessageCircleQuestion size={14} /> Question au public
              </div>
              {note.question}
            </div>
          )}
          <div className="mt-4 rounded-xl bg-white/5 p-3 text-[14px]">
            <div className="mb-1 flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#8cc4ff]">
              <ArrowRight size={14} /> Transition
            </div>
            {note.transition}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
