"use client";

import { motion } from "motion/react";
import { Check, Minus, Target, Users } from "lucide-react";
import SlideShell, { Disclaimer } from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";
import { CountUp } from "@/components/ui/AnimatedKPI";
import { useStepVisible } from "@/lib/store";

const GREY = "#c9d3e0";
const BLUE = "#0078e8";

function Person({ size, qualified, delay, show }: { size: number; qualified: boolean; delay: number; show: boolean }) {
  return (
    <motion.svg
      width={size}
      height={size * 1.2}
      viewBox="0 0 20 24"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.25, duration: 0.3 }}
    >
      <motion.g
        initial={{ fill: GREY }}
        animate={{ fill: qualified && show ? BLUE : GREY, scale: qualified && show ? [1, 1.25, 1] : 1 }}
        transition={{ delay: show ? 1.1 + delay : 0, duration: 0.5 }}
        style={{ transformOrigin: "10px 14px" }}
      >
        <circle cx="10" cy="6" r="5" />
        <path d="M1 24c0-6.2 4-10 9-10s9 3.8 9 10z" />
      </motion.g>
    </motion.svg>
  );
}

const LEFT_COUNT = 120;
const LEFT_QUALIFIED = new Set([14, 47, 73, 101]);
const RIGHT_COUNT = 32;
const RIGHT_QUALIFIED = new Set([0, 1, 2, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 24, 25, 26, 27, 28, 30, 31]);

function Crowd({ side }: { side: "left" | "right" }) {
  const show = useStepVisible(side === "left" ? 1 : 2);
  const left = side === "left";
  const count = left ? LEFT_COUNT : RIGHT_COUNT;
  const set = left ? LEFT_QUALIFIED : RIGHT_QUALIFIED;
  let q = 0;
  return (
    <div className={`flex flex-wrap justify-center ${left ? "gap-x-[5px] gap-y-[3px]" : "gap-x-[14px] gap-y-[8px]"}`}>
      {Array.from({ length: count }).map((_, i) => {
        const qualified = set.has(i);
        const d = qualified ? q++ * (left ? 0.35 : 0.07) : 0;
        return <Person key={i} size={left ? 22 : 38} qualified={qualified} delay={qualified ? d : (i % 12) * 0.02} show={show} />;
      })}
    </div>
  );
}

function Panel({ side }: { side: "left" | "right" }) {
  const left = side === "left";
  const items = left
    ? ["Forte visibilité", "Faible pertinence commerciale", "Peu de clients potentiels"]
    : ["Audience pertinente", "Besoins alignés avec votre offre", "Potentiel commercial plus élevé"];
  return (
    <Step n={left ? 1 : 2} className="flex-1">
      <div className={`relative flex h-full flex-col overflow-hidden rounded-[28px] p-6 ${left ? "glass" : "glass-strong ring-2 ring-[#0078e8]/30"}`}>
        {!left && <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-sky blur-2xl" />}
        <div className="relative flex items-end justify-between">
          <div>
            <div className={`text-[60px] font-extrabold leading-none tracking-tight ${left ? "text-[#7b8aa3]" : "text-gradient"}`}>
              <CountUp value={left ? 100000 : 5000} duration={1.6} />
            </div>
            <div className="mt-1 text-[22px] font-extrabold text-ink">vues</div>
          </div>
          <span className={`chip ${left ? "bg-[#eef1f5] text-[#6b778b]" : "bg-brand text-white"}`}>
            {left ? <Users size={16} /> : <Target size={16} />}
            {left ? "Audience non ciblée" : "Audience qualifiée"}
          </span>
        </div>

        <div className="relative mt-4 flex flex-1 items-center justify-center rounded-2xl bg-white/50 p-4">
          <Crowd side={side} />
        </div>

        <div className="relative mt-4 space-y-2">
          {items.map((t, i) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, x: left ? -10 : 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.12 }}
              className="flex items-center gap-2.5 text-[18px] font-bold text-ink"
            >
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-white ${
                  left ? (i === 0 ? "bg-[#9aa8bc]" : "bg-bad") : "bg-good"
                }`}
              >
                {left && i > 0 ? <Minus size={14} strokeWidth={3} /> : <Check size={14} strokeWidth={3} />}
              </span>
              {t}
            </motion.div>
          ))}
        </div>
      </div>
    </Step>
  );
}

export default function SlideQualifiedAttention() {
  return (
    <SlideShell
      kicker="L’attention qualifiée : la qualité avant la quantité"
      title={"Toutes les vues n’ont pas **la même valeur**."}
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 items-stretch gap-6">
          <Panel side="left" />
          <Step n={2} className="flex w-[70px] flex-col items-center justify-center gap-3" x={0} y={0}>
            <div className="grid h-16 w-16 place-items-center rounded-full bg-navy text-[20px] font-extrabold text-white shadow-lg">VS</div>
            <div className="flex flex-col items-center gap-1.5 text-[11px] font-extrabold uppercase text-muted">
              <span className="h-3 w-3 rounded-full" style={{ background: BLUE }} /> Prospect
              <span className="mt-1 h-3 w-3 rounded-full" style={{ background: GREY }} /> Hors cible
            </div>
          </Step>
          <Panel side="right" />
        </div>
        <Step n={3}>
          <div className="mt-4 flex items-center justify-between gap-6 rounded-2xl bg-navy px-6 py-3.5">
            <p className="text-[20px] font-bold text-white">
              « L’objectif n’est pas de devenir célèbre, mais de devenir <span className="text-[#7cc0ff]">visible auprès des bonnes personnes</span>. »
            </p>
            <Disclaimer className="shrink-0">Illustration pédagogique, chiffres fictifs.</Disclaimer>
          </div>
        </Step>
      </div>
    </SlideShell>
  );
}
