"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Eye,
  EyeOff,
  Keyboard,
  LayoutGrid,
  Minimize,
  NotebookPen,
  RefreshCcw,
  RotateCcw,
  Timer,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

function useElapsed() {
  const [start, setStart] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [paused, setPaused] = useState<number | null>(null);
  useEffect(() => {
    setStart(Date.now());
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const elapsed = start ? Math.max(0, (paused ?? now) - start) : 0;
  const s = Math.floor(elapsed / 1000);
  const label = `${String(Math.floor(s / 3600)).padStart(1, "0")}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  return {
    label,
    paused: paused !== null,
    toggle: () => {
      if (paused !== null) {
        setStart((st) => (st ?? Date.now()) + (Date.now() - paused));
        setPaused(null);
      } else setPaused(Date.now());
    },
    reset: () => {
      setStart(Date.now());
      setPaused(null);
      setNow(Date.now());
    },
  };
}

function Btn({
  onClick,
  label,
  children,
  active,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`group relative grid h-9 w-9 place-items-center rounded-xl transition ${
        active ? "bg-[#0078e8] text-white" : "text-[#0b3a80] hover:bg-[#0078e8]/10"
      }`}
    >
      {children}
      <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-[#071d49] px-2 py-1 text-[11px] font-semibold text-white opacity-0 transition group-hover:opacity-100">
        {label}
      </span>
    </button>
  );
}

export default function PresenterToolbar(props: {
  isFullscreen: boolean;
  revealMode: boolean;
  notesOpen: boolean;
  onFullscreen: () => void;
  onPrev: () => void;
  onNext: () => void;
  onOverview: () => void;
  onReplay: () => void;
  onReset: () => void;
  onToggleReveal: () => void;
  onToggleNotes: () => void;
  stepInfo: string | null;
}) {
  const timer = useElapsed();
  const [visible, setVisible] = useState(true);
  const [help, setHelp] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hovering = useRef(false);

  useEffect(() => {
    const wake = () => {
      setVisible(true);
      if (hideTimer.current) clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(() => {
        if (!hovering.current) setVisible(false);
      }, 2800);
    };
    wake();
    window.addEventListener("mousemove", wake);
    window.addEventListener("touchstart", wake);
    return () => {
      window.removeEventListener("mousemove", wake);
      window.removeEventListener("touchstart", wake);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  return (
    <>
      <motion.div
        data-no-nav
        onMouseEnter={() => (hovering.current = true)}
        onMouseLeave={() => (hovering.current = false)}
        animate={{ y: visible ? 0 : 70, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-2xl bg-white/80 p-1.5 shadow-[0_12px_40px_-12px_rgba(7,29,73,.35)] ring-1 ring-white backdrop-blur-xl"
      >
        <Btn onClick={props.onPrev} label="Précédent (←)">
          <ChevronLeft size={18} />
        </Btn>
        <Btn onClick={props.onNext} label="Suivant (→ / Espace)">
          <ChevronRight size={18} />
        </Btn>
        <div className="mx-1 h-6 w-px bg-[#0b3a80]/15" />
        <Btn onClick={props.onOverview} label="Vue d’ensemble (O)">
          <LayoutGrid size={17} />
        </Btn>
        <Btn onClick={props.onReplay} label="Rejouer l’animation (R)">
          <RotateCcw size={17} />
        </Btn>
        <Btn onClick={props.onReset} label="Réinitialiser les démonstrations">
          <RefreshCcw size={17} />
        </Btn>
        <Btn onClick={props.onToggleReveal} label={`Révélation progressive (P) : ${props.revealMode ? "activée" : "désactivée"}`} active={props.revealMode}>
          {props.revealMode ? <Eye size={17} /> : <EyeOff size={17} />}
        </Btn>
        {props.stepInfo && (
          <span className="rounded-lg bg-[#0078e8]/10 px-2 py-1 text-[12px] font-extrabold tabular-nums text-[#0078e8]">
            étape {props.stepInfo}
          </span>
        )}
        <Btn onClick={props.onToggleNotes} label="Notes du présentateur (N)" active={props.notesOpen}>
          <NotebookPen size={17} />
        </Btn>
        <Btn onClick={props.onFullscreen} label={props.isFullscreen ? "Quitter le plein écran (Échap)" : "Plein écran (F)"}>
          {props.isFullscreen ? <Minimize size={17} /> : <Expand size={17} />}
        </Btn>
        <div className="mx-1 h-6 w-px bg-[#0b3a80]/15" />
        <button
          onClick={timer.toggle}
          onDoubleClick={timer.reset}
          title="Chronomètre — clic : pause/reprise, double-clic : remise à zéro"
          className={`flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-[13px] font-extrabold tabular-nums transition hover:bg-[#0078e8]/10 ${
            timer.paused ? "text-amber-600" : "text-[#0b3a80]"
          }`}
        >
          <Timer size={16} />
          {timer.label}
        </button>
        <Btn onClick={() => setHelp((h) => !h)} label="Raccourcis clavier" active={help}>
          <Keyboard size={17} />
        </Btn>
      </motion.div>

      <AnimatePresence>
        {help && (
          <motion.div
            data-no-nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-20 left-1/2 z-40 w-[340px] -translate-x-1/2 rounded-2xl bg-[#071d49] p-5 text-[13px] text-white shadow-2xl"
            onClick={() => setHelp(false)}
          >
            <div className="mb-2 font-extrabold">Raccourcis</div>
            {[
              ["→ ↓ Espace", "Suivant / étape suivante"],
              ["← ↑", "Précédent"],
              ["Début / Fin", "Première / dernière slide"],
              ["F / Échap", "Plein écran / quitter"],
              ["O", "Vue d’ensemble"],
              ["R", "Rejouer l’animation"],
              ["P", "Révélation progressive"],
              ["N", "Notes du présentateur"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between border-t border-white/10 py-1.5">
                <span className="font-bold text-[#8cc4ff]">{k}</span>
                <span className="text-white/80">{v}</span>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
