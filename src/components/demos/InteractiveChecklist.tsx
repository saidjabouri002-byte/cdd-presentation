"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { useDemo } from "@/lib/store";

const ITEMS = [
  "Ai-je clairement identifié mon client idéal ?",
  "Mon offre répond-elle à ses véritables problèmes ?",
  "Mon offre est-elle structurée et différenciante ?",
  "Ai-je une landing page dédiée ?",
  "Ai-je une stratégie pour attirer l’attention ?",
  "Ai-je un tunnel pour convertir cette attention ?",
  "Est-ce que je collecte mes leads ?",
  "Ai-je un CRM et un processus de suivi ?",
];

function Ring({ value, total }: { value: number; total: number }) {
  const R = 52;
  const C = 2 * Math.PI * R;
  const pct = value / total;
  return (
    <div className="relative h-[130px] w-[130px]">
      <svg width="130" height="130" viewBox="0 0 130 130" className="-rotate-90">
        <circle cx="65" cy="65" r={R} fill="none" stroke="#dceeff" strokeWidth="13" />
        <motion.circle
          cx="65"
          cy="65"
          r={R}
          fill="none"
          stroke={pct === 1 ? "#16a34a" : "#0078e8"}
          strokeWidth="13"
          strokeLinecap="round"
          strokeDasharray={C}
          initial={{ strokeDashoffset: C }}
          animate={{ strokeDashoffset: C * (1 - pct) }}
          transition={{ type: "spring", stiffness: 70, damping: 16 }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="text-[34px] font-extrabold leading-none text-ink">
            {value}/{total}
          </div>
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-muted">briques</div>
        </div>
      </div>
    </div>
  );
}

export default function InteractiveChecklist() {
  const { demoVersion } = useDemo();
  return <Inner key={demoVersion} />;
}

function Inner() {
  const [checked, setChecked] = useState<boolean[]>(ITEMS.map(() => false));
  const count = checked.filter(Boolean).length;
  const msg =
    count === ITEMS.length
      ? "Votre système est complet : place à l’optimisation !"
      : count >= 5
        ? "Bonne base : il reste quelques briques à construire."
        : count >= 1
          ? "Chaque brique ajoutée rend votre acquisition plus prévisible."
          : "Cochez les briques déjà en place dans votre entreprise.";

  return (
    <div className="flex h-full gap-5" data-no-nav-keys>
      <div className="grid flex-1 grid-cols-1 gap-2">
        {ITEMS.map((it, i) => {
          const on = checked[i];
          return (
            <motion.button
              key={it}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.07 }}
              onClick={() => setChecked((c) => c.map((v, k) => (k === i ? !v : v)))}
              className={`flex items-center gap-3 rounded-2xl px-4 py-2.5 text-left transition ${
                on ? "bg-white shadow-[0_10px_24px_-14px_rgba(0,120,232,.8)] ring-2 ring-brand" : "bg-white/60 ring-1 ring-white hover:bg-white"
              }`}
            >
              <motion.span
                animate={{ scale: on ? [1, 1.25, 1] : 1, backgroundColor: on ? "#0078e8" : "#ffffff" }}
                className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-white ring-2 ring-[#bcd6f3]"
              >
                {on && <Check size={17} strokeWidth={3.5} />}
              </motion.span>
              <span className={`text-[18px] font-bold ${on ? "text-ink" : "text-[#3d4b63]"}`}>{it}</span>
            </motion.button>
          );
        })}
      </div>
      <div className="flex w-[190px] shrink-0 flex-col items-center justify-center gap-3 rounded-[24px] bg-white/60 p-4 text-center ring-1 ring-white">
        <Ring value={count} total={ITEMS.length} />
        <p className="text-[14px] font-bold leading-snug text-deep">{msg}</p>
        <button
          onClick={() => setChecked(ITEMS.map(() => false))}
          className="flex items-center gap-1 text-[12.5px] font-extrabold text-muted hover:text-brand"
        >
          <RotateCcw size={12} /> Tout décocher
        </button>
      </div>
    </div>
  );
}
