"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Flame, MessageSquareQuote, Snowflake, Sun, Thermometer, UserRound } from "lucide-react";
import SlideShell from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";

const LEVELS = [
  {
    t: "Prospect froid",
    icon: Snowflake,
    color: "#0ea5e9",
    soft: "#e0f2fe",
    who: "Ne vous connaît pas encore.",
    action: "Éduquer",
    content: ["Contenu éducatif", "Découverte de vos sujets"],
  },
  {
    t: "Prospect tiède",
    icon: Sun,
    color: "#f59e0b",
    soft: "#fef3c7",
    who: "Vous connaît et s’intéresse à votre solution.",
    action: "Rassurer",
    content: ["Témoignages", "Démonstrations", "Études de cas"],
  },
  {
    t: "Prospect chaud",
    icon: Flame,
    color: "#dc2626",
    soft: "#fee2e2",
    who: "Recherche une solution et envisage d’acheter.",
    action: "Convertir",
    content: ["Offre", "Rendez-vous", "Proposition commerciale"],
  },
];

function Illustration({ i }: { i: number }) {
  const L = LEVELS[i];
  const Icon = L.icon;
  const reduce = useReducedMotion();
  const anim =
    i === 0
      ? { rotate: [0, 180, 360] }
      : i === 1
        ? { rotate: [0, 45, 0], scale: [1, 1.08, 1] }
        : { scale: [1, 1.15, 0.95, 1], y: [0, -3, 0] };
  return (
    <div className="relative grid h-[120px] w-[120px] place-items-center">
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ background: `radial-gradient(circle, ${L.color}40, transparent 70%)` }}
        animate={reduce ? undefined : { scale: [0.9, 1.15, 0.9] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      />
      <div className="relative grid h-[92px] w-[92px] place-items-center rounded-full text-white shadow-lg ring-[6px] ring-white" style={{ background: L.color }}>
        <motion.div animate={reduce ? undefined : anim} transition={{ duration: i === 0 ? 8 : 1.8, repeat: Infinity, ease: i === 0 ? "linear" : "easeInOut" }}>
          <Icon size={46} strokeWidth={1.8} />
        </motion.div>
      </div>
      <div className="absolute -bottom-1 -right-1 grid h-10 w-10 place-items-center rounded-full bg-white shadow-md">
        <UserRound size={22} style={{ color: L.color }} />
      </div>
    </div>
  );
}

export default function SlideMaturity() {
  const reduce = useReducedMotion();
  return (
    <SlideShell
      kicker="Tous vos prospects ne sont pas prêts à acheter"
      title={"Adaptez votre communication au\n**niveau de maturité** de votre prospect."}
    >
      <div className="flex h-full flex-col">
        {/* temperature indicator */}
        <Step n={1}>
          <div className="glass relative flex items-center gap-4 rounded-2xl px-5 py-3">
            <Thermometer size={24} className="shrink-0 text-brand" />
            <div className="relative h-4 flex-1 rounded-full" style={{ background: "linear-gradient(90deg,#0ea5e9,#f59e0b 50%,#dc2626)" }}>
              <motion.div
                className="absolute top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white"
                initial={{ left: "4%" }}
                animate={
                  reduce
                    ? { left: "96%", boxShadow: "0 0 0 4px #dc2626" }
                    : { left: ["4%", "50%", "96%"], boxShadow: ["0 0 0 4px #0ea5e9", "0 0 0 4px #f59e0b", "0 0 0 4px #dc2626"] }
                }
                transition={{ duration: 5, repeat: Infinity, repeatDelay: 1, ease: "easeInOut", times: [0, 0.5, 1] }}
              >
                <UserRound size={20} className="text-ink" />
              </motion.div>
            </div>
            <span className="shrink-0 text-[14px] font-extrabold uppercase tracking-wider text-muted">Température d’achat</span>
          </div>
        </Step>

        <div className="mt-5 flex min-h-0 flex-1 items-stretch">
          {LEVELS.map((L, i) => (
            <div key={L.t} className="flex flex-1 items-stretch">
              <Step n={1 + i} delay={0.15} className="flex-1">
                <div className="glass-strong relative flex h-full flex-col items-center justify-center rounded-[28px] p-5 text-center" style={{ boxShadow: `inset 0 5px 0 ${L.color}, 0 22px 60px -24px rgba(7,59,145,.32)` }}>
                  <Illustration i={i} />
                  <div className="mt-3 text-[30px] font-extrabold" style={{ color: L.color }}>
                    {L.t}
                  </div>
                  <div className="mt-1 text-[19px] font-semibold leading-snug text-ink">{L.who}</div>
                  <div className="mt-3 rounded-2xl px-5 py-2 text-[22px] font-extrabold uppercase tracking-[0.12em] text-white" style={{ background: L.color }}>
                    {L.action}
                  </div>
                  <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                    {L.content.map((c) => (
                      <span key={c} className="rounded-full px-3 py-1 text-[14px] font-bold" style={{ background: L.soft, color: "#172033" }}>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </Step>
              {i < LEVELS.length - 1 && (
                <Step n={2 + i} className="flex w-[64px] items-center justify-center" x={-8} y={0}>
                  <motion.div
                    animate={reduce ? undefined : { x: [0, 8, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="grid h-12 w-12 place-items-center rounded-full text-white shadow-lg"
                    style={{ background: `linear-gradient(90deg, ${L.color}, ${LEVELS[i + 1].color})` }}
                  >
                    <ArrowRight size={24} />
                  </motion.div>
                </Step>
              )}
            </div>
          ))}
        </div>

        <Step n={4}>
          <div className="mt-4 flex items-center justify-center gap-3 rounded-2xl bg-navy px-6 py-3.5 text-[20px] font-bold text-white">
            <MessageSquareQuote size={22} className="text-[#7cc0ff]" />
            <span>
              « Le bon message, à la bonne personne, <span className="text-[#7cc0ff]">au bon moment</span>. »
            </span>
          </div>
        </Step>
      </div>
    </SlideShell>
  );
}
