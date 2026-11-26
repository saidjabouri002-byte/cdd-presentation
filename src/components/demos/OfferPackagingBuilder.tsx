"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { BadgeCheck, Check, Gift, Package, RotateCcw, ShieldCheck, Sparkles, Tag, Target, Type } from "lucide-react";
import { useSlide } from "@/lib/store";

const ELEMENTS = [
  { k: "Nom de l’offre", icon: Type },
  { k: "Promesse principale", icon: Target },
  { k: "Prestations incluses", icon: Package },
  { k: "Avantages et bénéfices", icon: Sparkles },
  { k: "Prix / modalités", icon: Tag },
  { k: "Garanties & réassurance", icon: ShieldCheck },
];

const SERVICES = [
  { t: "Saisie comptable", x: 10, y: 6, r: -6 },
  { t: "Déclarations fiscales", x: 190, y: 0, r: 4 },
  { t: "Bilan annuel", x: 60, y: 58, r: 3 },
  { t: "Paie & social", x: 230, y: 62, r: -4 },
  { t: "Conseil ponctuel", x: 120, y: 112, r: -2 },
];

const INCLUDED = [
  "Diagnostic financier initial",
  "Gestion comptable et fiscale",
  "Tableau de bord mensuel",
  "Calendrier des échéances",
  "Collecte simplifiée des documents",
  "Rendez-vous de suivi",
];

export default function OfferPackagingBuilder() {
  const { revealMode, step } = useSlide();
  const [auto, setAuto] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (revealMode) return;
    setAuto(0);
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let i = 1; i <= 6; i++) timers.push(setTimeout(() => setAuto(i), 700 + i * 750));
    return () => timers.forEach(clearTimeout);
  }, [run, revealMode]);

  const count = revealMode ? Math.min(Math.max(step, 0), 6) : auto;
  const done = count >= 6;

  return (
    <div className="flex h-full gap-5">
      {/* Ingredients */}
      <div className="glass flex w-[310px] flex-col rounded-[28px] p-5">
        <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-brand">Les 6 éléments du packaging</div>
        <div className="mt-4 flex flex-1 flex-col justify-between">
          {ELEMENTS.map((e, i) => {
            const Icon = e.icon;
            const inBox = i < count;
            return (
              <motion.div
                key={e.k}
                animate={{ opacity: inBox ? 1 : 0.55, x: inBox ? 6 : 0 }}
                className={`flex items-center gap-3 rounded-2xl p-2.5 ${inBox ? "bg-white shadow-sm" : ""}`}
              >
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-[16px] font-extrabold transition ${
                    inBox ? "bg-brand text-white" : "bg-sky text-brand"
                  }`}
                >
                  {inBox ? <Check size={18} strokeWidth={3} /> : i + 1}
                </span>
                <span className="flex items-center gap-2 text-[17px] font-extrabold text-ink">
                  <Icon size={16} className="text-brand" /> {e.k}
                </span>
              </motion.div>
            );
          })}
        </div>
        {!revealMode && (
          <button
            onClick={() => setRun((r) => r + 1)}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-[15px] font-extrabold text-white shadow-md hover:bg-[#006ad0]"
          >
            <RotateCcw size={15} /> Rejouer l’emballage
          </button>
        )}
      </div>

      {/* Box */}
      <div className="relative w-[420px] shrink-0">
        <div className="absolute left-0 right-0 top-0 h-[150px]">
          <div className="mb-1 text-center text-[13px] font-extrabold uppercase tracking-[0.16em] text-muted">
            {done ? "Une seule offre structurée" : "Avant : des services séparés"}
          </div>
          {SERVICES.map((s, i) => (
            <motion.span
              key={s.t}
              className="absolute whitespace-nowrap rounded-full border-2 border-dashed border-[#b8c4d6] bg-white/80 px-3 py-1.5 text-[14px] font-bold text-[#6b778b]"
              style={{ left: s.x + 20, top: s.y + 26 }}
              animate={
                done
                  ? { x: 210 - s.x - 80, y: 250 - s.y, scale: 0.3, opacity: 0, rotate: 0 }
                  : { x: 0, y: [0, -4, 0], scale: 1, opacity: 1, rotate: s.r }
              }
              transition={
                done
                  ? { duration: 0.7, delay: i * 0.06, ease: "easeIn" }
                  : { y: { duration: 2.4, repeat: Infinity, delay: i * 0.3 }, default: { duration: 0.4 } }
              }
            >
              {s.t}
            </motion.span>
          ))}
        </div>

        {/* flying element */}
        <AnimatePresence>
          {count > 0 && count <= 6 && (
            <motion.div
              key={count}
              className="absolute left-1/2 top-[160px] z-20 -translate-x-1/2 whitespace-nowrap rounded-xl bg-brand px-3 py-1.5 text-[15px] font-extrabold text-white shadow-lg"
              initial={{ x: -260, y: -10 + (count - 1) * 40, opacity: 0, scale: 1 }}
              animate={{ x: 0, y: 160, opacity: [0, 1, 1, 0], scale: [1, 1, 0.9, 0.4] }}
              transition={{ duration: 0.75, ease: "easeIn", times: [0, 0.2, 0.7, 1] }}
            >
              {ELEMENTS[count - 1].k}
            </motion.div>
          )}
        </AnimatePresence>

        <svg className="absolute bottom-6 left-1/2 -translate-x-1/2" width="380" height="330" viewBox="0 0 380 330">
          <defs>
            <linearGradient id="boxFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2f95ff" />
              <stop offset="1" stopColor="#073b91" />
            </linearGradient>
            <linearGradient id="boxSide" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0b5fc4" />
              <stop offset="1" stopColor="#062c6e" />
            </linearGradient>
            <radialGradient id="boxGlow">
              <stop offset="0" stopColor="#3aa0ff" stopOpacity=".7" />
              <stop offset="1" stopColor="#3aa0ff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="190" cy="312" rx="170" ry="16" fill="#073b91" opacity=".15" />
          <motion.ellipse cx="190" cy="120" rx="170" ry="90" fill="url(#boxGlow)" animate={{ opacity: done ? [0.4, 1, 0.4] : 0.25 }} transition={{ duration: 2, repeat: Infinity }} />
          {/* back flap */}
          <motion.path
            d="M70 110 L190 70 L310 110"
            fill="#5aaeff"
            animate={{ opacity: done ? 0 : 1 }}
          />
          {/* left & right flaps */}
          <motion.path
            d="M70 110 L20 70 L140 40 L190 70 Z"
            fill="#4aa3ff"
            style={{ transformOrigin: "130px 90px" }}
            animate={done ? { d: "M70 110 L190 145 L310 110 L190 70 Z" } : { d: "M70 110 L20 70 L140 40 L190 70 Z" }}
            transition={{ duration: 0.6 }}
          />
          <motion.path
            d="M310 110 L360 70 L240 40 L190 70 Z"
            fill="#2b8bf0"
            animate={done ? { d: "M310 110 L190 145 L70 110 L190 70 Z", opacity: 0 } : { d: "M310 110 L360 70 L240 40 L190 70 Z", opacity: 1 }}
            transition={{ duration: 0.6 }}
          />
          {/* body */}
          <path d="M70 110 L190 150 L190 300 L70 260 Z" fill="url(#boxFront)" />
          <path d="M190 150 L310 110 L310 260 L190 300 Z" fill="url(#boxSide)" />
          <path d="M70 110 L190 150 L310 110" fill="none" stroke="#9fd0ff" strokeWidth="2" />
          {/* label */}
          <motion.g animate={{ opacity: done ? 1 : 0.0 }} transition={{ delay: done ? 0.4 : 0 }}>
            <text
              x="0"
              y="0"
              textAnchor="middle"
              fontSize="16"
              fontWeight="800"
              fill="#ffffff"
              transform="translate(130 210) skewY(18.43)"
              style={{ filter: "drop-shadow(0 1px 2px rgba(7,29,73,.5))" }}
            >
              Finance 360°
            </text>
          </motion.g>
          {/* fill level */}
          <motion.path
            d="M190 290 L300 254 L300 254 L190 290 Z"
            fill="#9fd0ff"
            opacity={0.25}
            animate={{ d: `M190 290 L300 254 L300 ${254 - count * 22} L190 ${290 - count * 22} Z` }}
          />
        </svg>

        <div className="absolute bottom-0 left-0 right-0 text-center text-[15px] font-extrabold text-deep">
          {count}/6 éléments emballés
        </div>
      </div>

      {/* Final offer */}
      <div className="glass-strong relative flex-1 overflow-hidden rounded-[28px] p-6">
        <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-sky blur-2xl" />
        <div className="relative flex h-full flex-col gap-2.5">
          <Row show={count >= 1} label="Nom">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white shadow-md">
                <Gift size={24} />
              </span>
              <div className="text-[34px] font-extrabold leading-none text-navy">Finance 360°</div>
            </div>
          </Row>
          <Row show={count >= 2} label="Promesse">
            <div className="text-[18px] font-bold leading-snug text-ink">
              Un accompagnement comptable pour les dirigeants souhaitant <span className="text-brand">mieux maîtriser leurs finances</span>.
            </div>
          </Row>
          <Row show={count >= 3} label="Inclus">
            <div className="grid grid-cols-2 gap-x-3 gap-y-1">
              {INCLUDED.map((x) => (
                <div key={x} className="flex items-center gap-1.5 text-[14.5px] font-semibold text-ink">
                  <BadgeCheck size={16} className="shrink-0 text-brand" /> {x}
                </div>
              ))}
            </div>
          </Row>
          <Row show={count >= 4} label="Bénéfices">
            <div className="text-[15px] font-semibold leading-snug text-ink">
              Une vision claire chaque mois, aucune échéance oubliée, moins de temps passé sur l’administratif.
            </div>
          </Row>
          <Row show={count >= 5} label="Prix">
            <div className="text-[15px] font-semibold text-ink">Forfait adapté à la taille et aux besoins de l’entreprise.</div>
          </Row>
          <Row show={count >= 6} label="Réassurance">
            <div className="flex flex-wrap gap-2">
              {["Périmètre défini", "Interlocuteur dédié", "Calendrier de suivi"].map((x) => (
                <span key={x} className="chip bg-green-50 text-good">
                  <ShieldCheck size={15} /> {x}
                </span>
              ))}
            </div>
          </Row>
        </div>
      </div>
    </div>
  );
}

function Row({ show, label, children }: { show: boolean; label: string; children: React.ReactNode }) {
  return (
    <motion.div
      animate={{ opacity: show ? 1 : 0.12, y: show ? 0 : 8, filter: show ? "blur(0px)" : "blur(3px)" }}
      transition={{ duration: 0.45 }}
      className="flex gap-3 border-b border-[#0078e8]/10 pb-2.5 last:border-0"
    >
      <div className="w-[92px] shrink-0 pt-1 text-[12px] font-extrabold uppercase tracking-[0.12em] text-brand">{label}</div>
      <div className="flex-1">{children}</div>
    </motion.div>
  );
}
