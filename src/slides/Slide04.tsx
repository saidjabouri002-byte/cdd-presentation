"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Compass, Flag, IdCard, Mountain, Zap } from "lucide-react";
import SlideShell from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";

type Branch = "profil" | "situation" | "problemes" | "objectifs" | "obstacles";

const BRANCHES: { id: Branch; label: string; q: string; icon: typeof IdCard; x: number; y: number }[] = [
  { id: "profil", label: "Profil", q: "Qui est votre client idéal ?", icon: IdCard, x: 120, y: 70 },
  { id: "situation", label: "Situation", q: "Quelle est sa situation actuelle ?", icon: Compass, x: 680, y: 70 },
  { id: "problemes", label: "Problèmes", q: "Quels problèmes rencontre-t-il ?", icon: Zap, x: 40, y: 330 },
  { id: "objectifs", label: "Objectifs", q: "Quel résultat souhaite-t-il atteindre ?", icon: Flag, x: 760, y: 330 },
  { id: "obstacles", label: "Obstacles", q: "Qu’est-ce qui l’empêche d’y arriver ?", icon: Mountain, x: 410, y: 488 },
];

const EXAMPLES: Record<"comptable" | "transitaire", { who: string; persona: string; data: Record<Branch, string> }> = {
  comptable: {
    who: "Un cabinet comptable",
    persona: "Karim, 42 ans · Dirigeant de PME",
    data: {
      profil: "Dirigeant d’une PME de services de 5 à 50 salariés à Tanger, en croissance, qui prend lui-même les décisions financières.",
      situation: "Sa comptabilité est gérée au minimum. Les documents sont dispersés entre emails, WhatsApp et classeurs.",
      problemes: "Aucune visibilité sur sa trésorerie, stress à chaque échéance fiscale, temps perdu dans l’administratif.",
      objectifs: "Piloter son entreprise avec des chiffres fiables chaque mois et se concentrer sur son développement.",
      obstacles: "Manque de temps, peur de changer de prestataire, méfiance envers une nouvelle méthode de travail.",
    },
  },
  transitaire: {
    who: "Un transitaire",
    persona: "Samira, 38 ans · Responsable achats",
    data: {
      profil: "Responsable achats d’une entreprise industrielle importatrice installée en zone franche.",
      situation: "Elle importe chaque mois et coordonne elle-même plusieurs intervenants (transport, douane, stockage).",
      problemes: "Marchandises bloquées, retards de production, manque d’information fiable sur les expéditions.",
      objectifs: "Des délais maîtrisés, un interlocuteur unique et une visibilité claire sur chaque envoi.",
      obstacles: "Mauvaises expériences passées, procédures complexes, crainte de coûts cachés.",
    },
  },
};

const CENTER = { x: 520, y: 300 };

export default function Slide04() {
  const [sel, setSel] = useState<Branch>("profil");
  const [ex, setEx] = useState<"comptable" | "transitaire">("comptable");
  const example = EXAMPLES[ex];
  const branch = BRANCHES.find((b) => b.id === sel)!;

  return (
    <SlideShell
      number={4}
      kicker="Les fondations : votre client idéal"
      title={"Vous ne pouvez pas attirer efficacement\nun client que **vous ne comprenez pas**."}
    >
      <div className="flex h-full gap-6">
        {/* Canvas */}
        <div className="glass relative h-[600px] w-[1000px] shrink-0 overflow-hidden rounded-[30px]">
          <div className="dot-grid absolute inset-0 opacity-70" />
          <div className="absolute left-5 top-4 text-[13px] font-extrabold uppercase tracking-[0.16em] text-brand">
            Canevas du client idéal
          </div>
          <svg className="absolute inset-0" width={1000} height={600}>
            {BRANCHES.map((b, i) => {
              const bx = b.x + 100;
              const by = b.y + 36;
              const active = b.id === sel;
              return (
                <motion.path
                  key={b.id}
                  d={`M ${CENTER.x} ${CENTER.y} Q ${(CENTER.x + bx) / 2} ${by} ${bx} ${by}`}
                  fill="none"
                  stroke={active ? "#0078e8" : "#9cc6f2"}
                  strokeWidth={active ? 4 : 2.5}
                  strokeDasharray={active ? undefined : "6 7"}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 + i * 0.18 }}
                />
              );
            })}
          </svg>

          {/* customer */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 140, damping: 14, delay: 0.2 }}
            className="absolute flex flex-col items-center"
            style={{ left: CENTER.x - 95, top: CENTER.y - 110, width: 190 }}
          >
            <svg width="170" height="170" viewBox="0 0 170 170">
              <defs>
                <linearGradient id="cust" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="#3aa0ff" />
                  <stop offset="1" stopColor="#073b91" />
                </linearGradient>
              </defs>
              <circle cx="85" cy="85" r="82" fill="#fff" />
              <circle cx="85" cy="85" r="74" fill="url(#cust)" />
              <circle cx="85" cy="68" r="26" fill="#ffe2c8" />
              <path d="M58 64 q4 -30 30 -28 q24 2 24 26 q-8 -10 -26 -10 q-18 0 -28 12z" fill="#2b2b3a" />
              <path d="M34 146 q8 -46 51 -46 q43 0 51 46 a74 74 0 0 1 -102 0z" fill="#0b2a63" />
              <path d="M85 100 l-10 12 l10 30 l10 -30z" fill="#fff" />
              <path d="M85 106 l-4 6 l4 22 l4 -22z" fill="#0078e8" />
            </svg>
            <div className="-mt-2 rounded-full bg-navy px-4 py-1.5 text-[15px] font-extrabold text-white shadow-lg">
              {example.persona}
            </div>
          </motion.div>

          {BRANCHES.map((b, i) => {
            const Icon = b.icon;
            const active = b.id === sel;
            return (
              <Step key={b.id} n={1 + i} className="absolute" style={{ left: b.x, top: b.y, width: 220 }} delay={0.5 + i * 0.12}>
                <button
                  onClick={() => setSel(b.id)}
                  className={`w-full rounded-2xl p-3 text-left transition ${
                    active ? "blue-panel scale-[1.04] text-white" : "bg-white/90 text-ink shadow-md hover:-translate-y-0.5 hover:shadow-lg"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`grid h-8 w-8 place-items-center rounded-lg ${active ? "bg-white/20" : "bg-sky text-brand"}`}>
                      <Icon size={18} />
                    </span>
                    <span className="text-[18px] font-extrabold">
                      {i + 1}. {b.label}
                    </span>
                  </div>
                  <div className={`mt-1.5 text-[14px] font-semibold leading-snug ${active ? "text-white/90" : "text-muted"}`}>{b.q}</div>
                </button>
              </Step>
            );
          })}
        </div>

        {/* Example panel */}
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex rounded-2xl bg-white/70 p-1 ring-1 ring-white">
            {(["comptable", "transitaire"] as const).map((k) => (
              <button
                key={k}
                onClick={() => setEx(k)}
                className={`flex-1 rounded-xl px-3 py-2.5 text-[15px] font-extrabold transition ${
                  ex === k ? "bg-brand text-white shadow-md" : "text-muted hover:text-ink"
                }`}
              >
                {EXAMPLES[k].who}
              </button>
            ))}
          </div>

          <div className="glass-strong relative flex-1 overflow-hidden rounded-[28px] p-6">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-sky blur-2xl" />
            <div className="relative text-[13px] font-extrabold uppercase tracking-[0.16em] text-brand">
              Exemple concret · {example.who.toLowerCase()} cible…
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={sel + ex}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="relative"
              >
                <div className="mt-4 flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white">
                    <branch.icon size={24} />
                  </span>
                  <div className="text-[28px] font-extrabold text-ink">{branch.label}</div>
                </div>
                <div className="mt-2 text-[17px] font-bold text-deep">{branch.q}</div>
                <p className="mt-4 text-[22px] font-semibold leading-relaxed text-ink">{example.data[sel]}</p>
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-5 left-6 right-6 rounded-2xl bg-sky/70 p-3 text-[15px] font-semibold text-deep">
              👉 Cliquez sur chaque branche du canevas pour découvrir l’exemple.
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
