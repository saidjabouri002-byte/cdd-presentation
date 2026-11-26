"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { BadgeCheck, Building2, GraduationCap, MessageSquareQuote, RotateCcw, ShieldCheck, Star, TrendingUp, UserRound, Workflow } from "lucide-react";
import SlideShell from "@/components/ui/SlideShell";
import { useSlide } from "@/lib/store";

const W = 1488;
const CLIFF = 130;
const SPAN = W - 2 * CLIFF;
const colX = (k: number) => CLIFF + (k + 0.5) * (SPAN / 5);

const PILLARS = [
  { n: "01", t: "Expertise", d: "Démontrer votre maîtrise du sujet.", icon: GraduationCap },
  { n: "02", t: "Preuve sociale", d: "Présenter des témoignages authentiques.", icon: Star },
  { n: "03", t: "Études de cas", d: "Montrer des résultats concrets.", icon: TrendingUp },
  { n: "04", t: "Transparence", d: "Expliquer votre méthode de travail.", icon: Workflow },
  { n: "05", t: "Réassurance", d: "Répondre aux objections, réduire les risques.", icon: ShieldCheck },
];

function Mini({ k }: { k: number }) {
  switch (k) {
    case 0:
      return (
        <div className="flex items-center gap-2 rounded-lg bg-white p-2 shadow-sm">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-deep text-white">
            <GraduationCap size={16} />
          </span>
          <div className="flex-1 space-y-1">
            <div className="text-[10px] font-extrabold text-deep">Article · Conférence · Guide</div>
            <div className="h-1.5 w-4/5 rounded-full bg-[#dfe7f1]" />
          </div>
        </div>
      );
    case 1:
      return (
        <div className="rounded-lg bg-white p-2 shadow-sm">
          <div className="flex items-center gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} size={11} className="fill-amber-400 text-amber-400" />
            ))}
            <BadgeCheck size={12} className="ml-auto text-good" />
          </div>
          <div className="mt-1 h-1.5 w-full rounded-full bg-[#dfe7f1]" />
          <div className="mt-1 text-[9.5px] font-bold italic text-muted">Avis client réel, avec accord</div>
        </div>
      );
    case 2:
      return (
        <div className="flex items-end gap-2 rounded-lg bg-white p-2 shadow-sm">
          <div className="flex-1">
            <div className="text-[9px] font-extrabold uppercase text-bad">Avant</div>
            <div className="mt-0.5 flex items-end gap-0.5">
              {[14, 10, 16, 8].map((h, i) => (
                <span key={i} className="w-2.5 rounded-sm bg-[#cbd5e1]" style={{ height: h }} />
              ))}
            </div>
          </div>
          <TrendingUp size={14} className="mb-1 text-brand" />
          <div className="flex-1">
            <div className="text-[9px] font-extrabold uppercase text-good">Après</div>
            <div className="mt-0.5 flex items-end gap-0.5">
              {[10, 14, 18, 22].map((h, i) => (
                <span key={i} className="w-2.5 rounded-sm bg-good" style={{ height: h }} />
              ))}
            </div>
          </div>
        </div>
      );
    case 3:
      return (
        <div className="flex items-center justify-between rounded-lg bg-white p-2 shadow-sm">
          {["Diagnostic", "Plan", "Suivi"].map((s, i) => (
            <div key={s} className="flex items-center gap-1">
              <span className="rounded-md bg-sky px-1.5 py-0.5 text-[9.5px] font-extrabold text-deep">
                {i + 1}. {s}
              </span>
              {i < 2 && <span className="text-[10px] font-bold text-brand">→</span>}
            </div>
          ))}
        </div>
      );
    default:
      return (
        <div className="flex items-center gap-2 rounded-lg bg-white p-2 shadow-sm">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-good text-white">
            <ShieldCheck size={16} />
          </span>
          <div className="text-[10px] font-extrabold leading-tight text-ink">FAQ · Périmètre clair · Engagements</div>
        </div>
      );
  }
}

export default function SlideTrust() {
  const { revealMode, step } = useSlide();
  const reduce = useReducedMotion();
  const [auto, setAuto] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (revealMode) return;
    if (reduce) {
      setAuto(6);
      return;
    }
    setAuto(0);
    const timers = Array.from({ length: 6 }, (_, i) => setTimeout(() => setAuto(i + 1), 700 + i * 650));
    return () => timers.forEach(clearTimeout);
  }, [revealMode, reduce, run]);

  const built = revealMode ? Math.min(Math.max(step, 0), 6) : auto;
  const complete = built >= 5;
  const deckY = 120;

  return (
    <SlideShell
      kicker="Construire la confiance avant de vendre"
      title={"Avant d’acheter, le client doit croire en votre capacité\nà **résoudre son problème**."}
    >
      <div className="flex h-full flex-col">
        {/* Pillar cards */}
        <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(5, 1fr)", paddingLeft: CLIFF, paddingRight: CLIFF }}>
          {PILLARS.map((p, k) => {
            const Icon = p.icon;
            const on = built > k;
            return (
              <motion.div
                key={p.t}
                animate={{ opacity: on ? 1 : 0.28, y: on ? 0 : 10, filter: on ? "blur(0px)" : "blur(2px)" }}
                transition={{ duration: 0.45 }}
                className="glass-strong rounded-[22px] p-3"
              >
                <div className="flex items-center gap-2">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white">
                    <Icon size={18} />
                  </span>
                  <div>
                    <div className="text-[12px] font-extrabold text-brand">{p.n}</div>
                    <div className="text-[18px] font-extrabold leading-none text-ink">{p.t}</div>
                  </div>
                </div>
                <div className="mt-2 min-h-[38px] text-[14px] font-semibold leading-snug text-muted">{p.d}</div>
                <div className="mt-2">
                  <Mini k={k} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bridge scene */}
        <div className="relative mt-2 h-[260px]">
          <svg className="absolute inset-0" width={W} height={260}>
            <defs>
              <linearGradient id="cliff" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#c7dcf3" />
                <stop offset="1" stopColor="#e9f1fa" />
              </linearGradient>
              <linearGradient id="deck" x1="0" x2="1">
                <stop offset="0" stopColor="#3aa0ff" />
                <stop offset="1" stopColor="#073b91" />
              </linearGradient>
            </defs>
            {/* gap / river */}
            <path d={`M ${CLIFF} 260 L ${CLIFF} ${deckY + 14} L ${W - CLIFF} ${deckY + 14} L ${W - CLIFF} 260 Z`} fill="#0078e8" opacity=".05" />
            <path d={`M 0 ${deckY + 14} L ${CLIFF} ${deckY + 14} L ${CLIFF + 18} 260 L 0 260 Z`} fill="url(#cliff)" />
            <path d={`M ${W} ${deckY + 14} L ${W - CLIFF} ${deckY + 14} L ${W - CLIFF - 18} 260 L ${W} 260 Z`} fill="url(#cliff)" />
            {/* connectors from cards */}
            {PILLARS.map((p, k) => (
              <motion.line
                key={`c-${p.t}`}
                x1={colX(k)}
                x2={colX(k)}
                y1={0}
                y2={deckY - 4}
                stroke="#0078e8"
                strokeWidth="2"
                strokeDasharray="4 5"
                animate={{ opacity: built > k ? 0.45 : 0 }}
              />
            ))}
            {/* pillars */}
            {PILLARS.map((p, k) => (
              <motion.rect
                key={p.t}
                x={colX(k) - 16}
                width={32}
                rx={6}
                fill="url(#deck)"
                initial={{ y: 260, height: 0 }}
                animate={built > k ? { y: deckY + 6, height: 260 - deckY - 6 } : { y: 260, height: 0 }}
                transition={{ type: "spring", stiffness: 120, damping: 16 }}
              />
            ))}
            {/* deck segments */}
            {PILLARS.map((p, k) => (
              <motion.rect
                key={`d-${p.t}`}
                x={CLIFF + k * (SPAN / 5)}
                y={deckY}
                height={14}
                rx={4}
                fill="url(#deck)"
                initial={{ width: 0 }}
                animate={{ width: built > k ? SPAN / 5 + 1 : 0 }}
                transition={{ duration: 0.5, delay: built > k ? 0.15 : 0 }}
              />
            ))}
            {/* rail */}
            <motion.path
              d={`M ${CLIFF} ${deckY - 28} L ${W - CLIFF} ${deckY - 28}`}
              stroke="#0078e8"
              strokeOpacity=".35"
              strokeWidth="3"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: built / 5 }}
              transition={{ duration: 0.5 }}
            />
          </svg>

          {/* prospect */}
          <motion.div
            className="absolute flex flex-col items-center"
            style={{ top: deckY - 74 }}
            initial={{ left: 30 }}
            animate={complete && built >= 6 ? { left: [30, W - CLIFF - 150] } : { left: 30 }}
            transition={{ duration: 2.6, ease: "easeInOut" }}
          >
            <div className="grid h-[58px] w-[58px] place-items-center rounded-full bg-[#ff7a1a] text-white shadow-lg ring-4 ring-white">
              <UserRound size={30} />
            </div>
            <span className="mt-1 rounded-full bg-[#ff7a1a] px-2.5 py-0.5 text-[12px] font-extrabold text-white">Prospect</span>
          </motion.div>

          {/* company */}
          <div className="absolute right-6 flex flex-col items-center" style={{ top: deckY - 78 }}>
            <motion.div
              animate={{ boxShadow: complete ? "0 0 0 8px rgba(22,163,74,.25)" : "0 0 0 0px rgba(0,0,0,0)" }}
              className="grid h-[62px] w-[62px] place-items-center rounded-2xl bg-navy text-white"
            >
              <Building2 size={30} />
            </motion.div>
            <span className="mt-1 rounded-full bg-navy px-2.5 py-0.5 text-[12px] font-extrabold text-white">Votre entreprise</span>
          </div>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-center">
            <motion.div
              animate={{ opacity: complete ? 1 : 0.85 }}
              className={`rounded-full px-4 py-1.5 text-[15px] font-extrabold ${complete ? "bg-good text-white" : "bg-white/80 text-deep"}`}
            >
              {complete ? "Le pont de confiance est construit : la décision devient possible" : `Pont de confiance : ${built}/5 piliers`}
            </motion.div>
          </div>
          {!revealMode && (
            <button
              onClick={() => setRun((r) => r + 1)}
              className="absolute bottom-3 right-6 flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-[13px] font-extrabold text-brand shadow-sm hover:bg-white"
            >
              <RotateCcw size={13} /> Reconstruire
            </button>
          )}
        </div>

        <motion.div
          animate={{ opacity: built >= 6 ? 1 : 0, y: built >= 6 ? 0 : 10 }}
          className="mt-auto flex items-center justify-center gap-3 rounded-2xl bg-navy px-6 py-3.5 text-[20px] font-bold text-white"
        >
          <MessageSquareQuote size={22} className="text-[#7cc0ff]" />
          <span>
            « Plus l’investissement est important, <span className="text-[#7cc0ff]">plus la confiance est déterminante</span>. »
          </span>
        </motion.div>
      </div>
    </SlideShell>
  );
}
