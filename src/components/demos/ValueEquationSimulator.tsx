"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { ArrowDown, ArrowUp, RotateCcw } from "lucide-react";
import { CountUp } from "@/components/ui/AnimatedKPI";

type Lever = { id: "r" | "p" | "d" | "e"; label: string; hint: string; up: boolean; low: string; high: string };

const LEVERS: Lever[] = [
  { id: "r", label: "Résultat désiré", hint: "Augmenter l’attractivité du résultat", up: true, low: "Flou", high: "Très désirable" },
  { id: "p", label: "Probabilité perçue de réussite", hint: "Renforcer la confiance dans la réussite", up: true, low: "Doute", high: "Confiance" },
  { id: "d", label: "Délai d’obtention", hint: "Réduire le délai avant les premiers bénéfices", up: false, low: "Rapide", high: "Très long" },
  { id: "e", label: "Effort et sacrifices", hint: "Simplifier les efforts demandés au client", up: false, low: "Simple", high: "Très exigeant" },
];

const DEFAULTS = { r: 5, p: 4, d: 7, e: 7 };

/** Educational score: log-scaled (R×P)/(D×E) mapped on 0–100. */
export const valueScore = (v: typeof DEFAULTS) => {
  const raw = (v.r * v.p) / (v.d * v.e);
  return Math.round(Math.min(100, Math.max(0, ((Math.log10(raw) + 2) / 4) * 100)));
};

function Gauge({ score }: { score: number }) {
  const R = 110;
  const C = Math.PI * R;
  const color = score >= 66 ? "#16a34a" : score >= 40 ? "#0078e8" : "#dc2626";
  return (
    <div className="relative h-[150px] w-[260px]">
      <svg width="260" height="150" viewBox="0 0 260 150">
        <path d={`M 20 135 A ${R} ${R} 0 0 1 240 135`} fill="none" stroke="#dceeff" strokeWidth="22" strokeLinecap="round" />
        <motion.path
          d={`M 20 135 A ${R} ${R} 0 0 1 240 135`}
          fill="none"
          stroke={color}
          strokeWidth="22"
          strokeLinecap="round"
          strokeDasharray={C}
          animate={{ strokeDashoffset: C * (1 - score / 100), stroke: color }}
          initial={{ strokeDashoffset: C }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
        />
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">
        <div className="text-[52px] font-extrabold leading-none text-ink">
          <CountUp value={score} duration={0.6} />
        </div>
        <div className="text-[13px] font-bold uppercase tracking-wider text-muted">Valeur perçue / 100</div>
      </div>
    </div>
  );
}

export default function ValueEquationSimulator() {
  const [v, setV] = useState(DEFAULTS);
  const score = valueScore(v);

  return (
    <div className="glass-strong flex h-full gap-6 rounded-[28px] p-5" data-no-nav>
      <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-4">
        {LEVERS.map((l) => {
          const val = v[l.id];
          const fill = ((val - 1) / 9) * 100;
          return (
            <label key={l.id} className="block rounded-2xl bg-white/70 p-3.5 ring-1 ring-[#0078e8]/10">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[16px] font-extrabold text-ink">
                  <span className={`grid h-6 w-6 place-items-center rounded-full text-white ${l.up ? "bg-good" : "bg-brand"}`}>
                    {l.up ? <ArrowUp size={14} strokeWidth={3} /> : <ArrowDown size={14} strokeWidth={3} />}
                  </span>
                  {l.label}
                </span>
                <span className="rounded-lg bg-sky px-2 py-0.5 text-[15px] font-extrabold tabular-nums text-brand">{val}/10</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                step={1}
                value={val}
                onChange={(e) => setV((s) => ({ ...s, [l.id]: Number(e.target.value) }))}
                className="range mt-3"
                style={{ ["--fill" as string]: `${fill}%` }}
                aria-label={l.label}
              />
              <div className="mt-1 flex justify-between text-[12px] font-semibold text-muted">
                <span>{l.low}</span>
                <span>{l.high}</span>
              </div>
              <div className="mt-1 text-[13px] font-semibold text-deep">{l.hint}</div>
            </label>
          );
        })}
      </div>
      <div className="flex w-[290px] flex-col items-center justify-between rounded-2xl bg-gradient-to-b from-white to-[#eaf4ff] p-4">
        <Gauge score={score} />
        <p className="text-center text-[14px] font-semibold leading-snug text-muted">
          {score >= 66
            ? "Offre très attractive : le client voit vite un résultat clair, avec peu d’effort."
            : score >= 40
              ? "Offre correcte : il reste des leviers à activer."
              : "Offre peu attractive : le client doute ou trouve le chemin trop long."}
        </p>
        <button
          onClick={() => setV(DEFAULTS)}
          className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[14px] font-extrabold text-brand shadow-sm ring-1 ring-[#0078e8]/20 hover:bg-sky"
        >
          <RotateCcw size={15} /> Réinitialiser
        </button>
      </div>
    </div>
  );
}
