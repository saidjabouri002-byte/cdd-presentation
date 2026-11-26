"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Activity, BadgeCheck, ClipboardX, EyeOff, Layers, Megaphone, MessageCircleQuestion, UserRound, UserX } from "lucide-react";
import SlideShell from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";
import { useSlide } from "@/lib/store";

const PROBLEMS = [
  { icon: Megaphone, t: "Dépendance au bouche-à-oreille", d: "Les clients arrivent… quand quelqu’un vous recommande." },
  { icon: Activity, t: "Acquisition irrégulière", d: "Des mois pleins, puis des mois vides, sans savoir pourquoi." },
  { icon: Layers, t: "Services peu différenciés", d: "Le prospect compare… et finit par comparer les prix." },
  { icon: EyeOff, t: "Manque de visibilité", d: "Les bonnes personnes ne savent pas que vous existez." },
  { icon: UserX, t: "Peu de conversions", d: "Des prospects intéressés qui ne passent jamais à l’action." },
  { icon: ClipboardX, t: "Aucun suivi structuré", d: "Relances oubliées, opportunités perdues." },
];

const W = 900;
const H = 600;
const CX = W / 2;
const CY = H / 2;

export default function Slide02() {
  const { step, revealMode } = useSlide();
  const [askOpen, setAskOpen] = useState(false);
  const reveal = askOpen || (revealMode && step >= 3);

  const nodes = PROBLEMS.map((p, i) => {
    const a = (-90 + i * 60) * (Math.PI / 180);
    return { ...p, x: CX + Math.cos(a) * 335, y: CY + Math.sin(a) * 218 };
  });

  return (
    <SlideShell
      number={2}
      kicker="Le constat"
      title={"Avoir une excellente expertise ne garantit pas\nd’avoir **suffisamment de clients**."}
    >
      <div className="flex h-full gap-8">
        {/* Diagram */}
        <div className="relative shrink-0" style={{ width: W, height: H }}>
          <svg className="absolute inset-0" width={W} height={H}>
            <defs>
              <radialGradient id="hub" cx="50%" cy="40%">
                <stop offset="0" stopColor="#3aa0ff" />
                <stop offset="1" stopColor="#073b91" />
              </radialGradient>
            </defs>
            <ellipse cx={CX} cy={CY} rx={335} ry={218} fill="none" stroke="#0078e8" strokeOpacity=".12" strokeDasharray="4 8" />
            {nodes.map((n, i) => (
              <g key={i}>
                <motion.line
                  x1={CX}
                  y1={CY}
                  x2={n.x}
                  y2={n.y}
                  stroke="#dc2626"
                  strokeOpacity=".35"
                  strokeWidth={2}
                  strokeDasharray="5 7"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.5 + i * 0.15, duration: 0.6 }}
                />
                {/* a lost opportunity escaping from the business */}
                <motion.circle
                  r={5}
                  fill="#dc2626"
                  initial={{ cx: CX, cy: CY, opacity: 0 }}
                  animate={{ cx: [CX, n.x], cy: [CY, n.y], opacity: [0, 1, 0] }}
                  transition={{ duration: 2.4, delay: 1.2 + i * 0.4, repeat: Infinity, repeatDelay: 1.6, ease: "easeOut" }}
                />
              </g>
            ))}
          </svg>

          {/* Hub */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 160, damping: 16, delay: 0.2 }}
            className="absolute flex flex-col items-center"
            style={{ left: CX - 110, top: CY - 98, width: 220 }}
          >
            <div className="relative grid h-[130px] w-[130px] place-items-center rounded-full bg-[radial-gradient(circle_at_50%_35%,#3aa0ff,#073b91)] text-white shadow-[0_20px_50px_-12px_rgba(0,120,232,.8)] ring-8 ring-white/70">
              <UserRound size={64} strokeWidth={1.6} />
              <span className="absolute -right-1 bottom-2 grid h-10 w-10 place-items-center rounded-full bg-white text-good shadow-md">
                <BadgeCheck size={24} />
              </span>
            </div>
            <div className="mt-3 rounded-full bg-white px-4 py-1.5 text-center text-[15px] font-extrabold text-navy shadow-sm">
              Le dirigeant & son expertise
            </div>
          </motion.div>

          {nodes.map((n, i) => {
            const Icon = n.icon;
            return (
              <Step key={n.t} n={1} delay={0.35 + i * 0.12} className="absolute" style={{ left: n.x - 135, top: n.y - 52, width: 270 }}>
                <div className="glass-strong relative rounded-2xl p-3.5 pr-4">
                  <span className="absolute -right-1.5 -top-1.5 h-3.5 w-3.5 text-bad">
                    <span className="pulse-ring relative block h-3.5 w-3.5 rounded-full bg-bad" />
                  </span>
                  <div className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-red-50 text-bad">
                      <Icon size={21} />
                    </span>
                    <div>
                      <div className="text-[16px] font-extrabold leading-tight text-ink">{n.t}</div>
                      <div className="mt-0.5 text-[13.5px] font-medium leading-snug text-muted">{n.d}</div>
                    </div>
                  </div>
                </div>
              </Step>
            );
          })}
        </div>

        {/* Right column */}
        <div className="flex flex-1 flex-col justify-center gap-5">
          <Step n={1} delay={0.2}>
            <div className="glass rounded-3xl p-6">
              <div className="text-[14px] font-extrabold uppercase tracking-[0.16em] text-bad">Le vrai problème</div>
              <p className="mt-2 text-[24px] font-bold leading-snug text-ink">
                Ce n’est pas votre expertise.
                <br />
                C’est l’<span className="text-brand">absence de système</span> pour la rendre visible et désirable.
              </p>
              <div className="mt-4 flex items-center gap-2 text-[14px] font-semibold text-muted">
                <span className="h-3 w-3 rounded-full bg-bad" /> = opportunité perdue
              </div>
            </div>
          </Step>

          <Step n={2} delay={0.4}>
            <div className="blue-panel relative overflow-hidden rounded-3xl p-6 text-white">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
              <div className="flex items-center gap-2 text-[14px] font-extrabold uppercase tracking-[0.16em] text-[#bfe0ff]">
                <MessageCircleQuestion size={18} /> Question au public
              </div>
              <AnimatePresence mode="wait">
                {reveal ? (
                  <motion.p
                    key="q"
                    initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.7 }}
                    className="mt-3 text-[27px] font-extrabold leading-snug"
                  >
                    « Si vos recommandations s’arrêtaient demain, votre entreprise saurait-elle encore générer de nouveaux clients ? »
                  </motion.p>
                ) : (
                  <motion.button
                    key="b"
                    exit={{ opacity: 0 }}
                    onClick={() => setAskOpen(true)}
                    className="mt-4 rounded-full bg-white px-5 py-2.5 text-[16px] font-extrabold text-brand shadow-lg transition hover:scale-[1.03]"
                  >
                    Révéler la question
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </Step>
        </div>
      </div>
    </SlideShell>
  );
}
