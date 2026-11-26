"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function SlideNavigation({
  index,
  total,
  onPrev,
  onNext,
}: {
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="fixed bottom-3 right-4 z-30 flex items-center gap-2" data-no-nav>
      <button
        onClick={onPrev}
        disabled={index === 0}
        aria-label="Slide précédente"
        className="grid h-9 w-9 place-items-center rounded-full bg-white/70 text-[#0b3a80] shadow-sm ring-1 ring-white backdrop-blur transition hover:bg-white disabled:opacity-30"
      >
        <ChevronLeft size={18} />
      </button>
      <div className="min-w-[74px] rounded-full bg-white/70 px-3 py-1.5 text-center text-[13px] font-extrabold tabular-nums text-[#0b3a80] ring-1 ring-white backdrop-blur">
        {String(index + 1).padStart(2, "0")} <span className="text-[#8aa0bf]">/ {total}</span>
      </div>
      <button
        onClick={onNext}
        aria-label="Slide suivante"
        className="grid h-9 w-9 place-items-center rounded-full bg-[#0078e8] text-white shadow-[0_6px_18px_-6px_rgba(0,120,232,.8)] transition hover:bg-[#006ad0]"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}
