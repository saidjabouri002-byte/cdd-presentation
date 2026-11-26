"use client";

import { useEffect, useState } from "react";

export const STAGE_W = 1600;
export const STAGE_H = 900;

/** Fixed 16:9 design canvas (1600×900) scaled to fit any viewport without overflow. */
export default function SlideContainer({ children }: { children: React.ReactNode }) {
  const [box, setBox] = useState<{ scale: number; left: number; top: number } | null>(null);

  useEffect(() => {
    const fit = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const scale = Math.min(w / STAGE_W, h / STAGE_H);
      setBox({ scale, left: (w - STAGE_W * scale) / 2, top: (h - STAGE_H * scale) / 2 });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <div
      className="absolute origin-top-left overflow-hidden shadow-[0_30px_80px_-40px_rgba(7,29,73,.35)]"
      style={{
        width: STAGE_W,
        height: STAGE_H,
        transform: box ? `translate(${box.left}px, ${box.top}px) scale(${box.scale})` : undefined,
        opacity: box ? 1 : 0,
      }}
    >
      {children}
    </div>
  );
}
