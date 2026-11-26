"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CalendarCheck, ClipboardList, Download, Filter, Handshake, Megaphone, MessageCircle, PanelTop, UserPlus, Repeat } from "lucide-react";
import SlideShell from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";
import { CalendarMockup, FormMockup, MiniCrmMockup, QualificationMockup, ResourceMockup, WhatsAppMockup } from "@/components/demos/Mockups";

type StepDef = { t: string; icon: typeof PanelTop };

const FUNNELS: {
  name: string;
  short: string;
  steps: StepDef[];
  ideal: string[];
  why: string;
  mock: React.ReactNode[];
}[] = [
  {
    name: "Tunnel 1 · Prise de rendez-vous",
    short: "Prise de rendez-vous",
    steps: [
      { t: "Contenu ou publicité", icon: Megaphone },
      { t: "Landing page", icon: PanelTop },
      { t: "Formulaire", icon: ClipboardList },
      { t: "Rendez-vous", icon: CalendarCheck },
      { t: "Vente", icon: Handshake },
    ],
    ideal: ["Cabinets comptables", "Cabinets dentaires", "Consultants"],
    why: "Le prospect sait ce qu’il veut : on l’amène directement à un échange avec vous.",
    mock: [<FormMockup key="f" />, <CalendarMockup key="c" />],
  },
  {
    name: "Tunnel 2 · Contact WhatsApp",
    short: "Contact WhatsApp",
    steps: [
      { t: "Publicité ou contenu", icon: Megaphone },
      { t: "Landing page", icon: PanelTop },
      { t: "WhatsApp", icon: MessageCircle },
      { t: "Qualification", icon: Filter },
      { t: "Vente", icon: Handshake },
    ],
    ideal: ["Cycles de vente courts", "Ventes conversationnelles", "Services de proximité"],
    why: "La conversation démarre là où vos clients sont déjà : rapide, simple et personnelle.",
    mock: [<WhatsAppMockup key="w" />, <QualificationMockup key="q" />],
  },
  {
    name: "Tunnel 3 · Diagnostic ou ressource gratuite",
    short: "Diagnostic / ressource",
    steps: [
      { t: "Contenu ou publicité", icon: Megaphone },
      { t: "Ressource ou diagnostic", icon: Download },
      { t: "Collecte du lead", icon: UserPlus },
      { t: "Suivi", icon: Repeat },
      { t: "Rendez-vous", icon: CalendarCheck },
      { t: "Vente", icon: Handshake },
    ],
    ideal: ["Services complexes", "Ventes à forte valeur", "Besoin d’éducation et de confiance"],
    why: "On apporte de la valeur avant de vendre : le prospect découvre votre expertise, vous gardez le contact.",
    mock: [<ResourceMockup key="r" />, <MiniCrmMockup key="m" />],
  },
];

export default function Slide15() {
  const [idx, setIdx] = useState(0);
  const f = FUNNELS[idx];
  const n = f.steps.length;

  return (
    <SlideShell
      number={15}
      kicker="Trois tunnels adaptés aux entreprises de services"
      title={"Le bon tunnel dépend du type de service\net de la **maturité du prospect**."}
    >
      <div className="flex h-full flex-col">
        <div className="flex gap-2 rounded-2xl bg-white/70 p-1 ring-1 ring-white" style={{ width: "fit-content" }}>
          {FUNNELS.map((x, i) => (
            <button
              key={x.name}
              onClick={() => setIdx(i)}
              className={`rounded-xl px-4 py-2.5 text-[16px] font-extrabold transition ${
                idx === i ? "bg-brand text-white shadow-md" : "text-muted hover:bg-white hover:text-ink"
              }`}
            >
              <span className={`mr-2 rounded-md px-1.5 py-0.5 text-[13px] ${idx === i ? "bg-white/25" : "bg-sky text-brand"}`}>{i + 1}</span>
              {x.short}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="mt-5 flex flex-1 flex-col"
          >
            {/* flow */}
            <Step n={1}>
              <div className="glass relative rounded-[28px] py-5">
                <svg className="absolute left-0 top-0 h-full w-full" viewBox="0 0 1488 150" preserveAspectRatio="none">
                  <line x1={1488 / (n * 2)} y1="58" x2={1488 - 1488 / (n * 2)} y2="58" stroke="#0078e8" strokeOpacity=".15" strokeWidth="6" />
                  <motion.line
                    x1={1488 / (n * 2)}
                    y1="58"
                    x2={1488 - 1488 / (n * 2)}
                    y2="58"
                    stroke="#0078e8"
                    strokeWidth="6"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.6, delay: 0.2 }}
                  />
                </svg>
                <motion.div
                  className="absolute top-[47px] z-10 h-6 w-6 rounded-full bg-[#ff7a1a] shadow-[0_0_0_6px_rgba(255,122,26,.25)]"
                  initial={{ left: `${100 / (n * 2)}%` }}
                  animate={{ left: [`${100 / (n * 2)}%`, `${100 - 100 / (n * 2)}%`] }}
                  transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 0.6, ease: "easeInOut", delay: 1 }}
                  style={{ marginLeft: -12 }}
                />
                <div className="relative grid" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
                  {f.steps.map((s, i) => {
                    const Icon = s.icon;
                    const last = i === n - 1;
                    return (
                      <motion.div
                        key={s.t}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + i * 0.18 }}
                        className="flex flex-col items-center"
                      >
                        <div
                          className={`grid h-[64px] w-[64px] place-items-center rounded-2xl text-white ring-4 ring-white ${
                            last ? "bg-good" : "bg-brand"
                          } shadow-[0_12px_24px_-10px_rgba(0,120,232,.8)]`}
                        >
                          <Icon size={28} />
                        </div>
                        <div className="mt-2 text-center text-[17px] font-extrabold text-ink">{s.t}</div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </Step>

            <div className="mt-5 flex min-h-0 flex-1 gap-5">
              <Step n={2} className="w-[420px] shrink-0">
                <div className="glass-strong flex h-full flex-col rounded-[28px] p-6">
                  <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-brand">{f.name}</div>
                  <div className="mt-3 text-[16px] font-extrabold text-muted">Idéal pour :</div>
                  <div className="mt-2 flex flex-col gap-2">
                    {f.ideal.map((x) => (
                      <div key={x} className="flex items-center gap-2 rounded-xl bg-sky/70 px-3 py-2 text-[18px] font-extrabold text-deep">
                        <span className="h-2 w-2 rounded-full bg-brand" /> {x}
                      </div>
                    ))}
                  </div>
                  <p className="mt-auto text-[17px] font-semibold leading-snug text-ink">{f.why}</p>
                </div>
              </Step>
              <Step n={3} className="grid flex-1 grid-cols-2 gap-5">
                {f.mock.map((m, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.2 }} className="h-full">
                    {m}
                  </motion.div>
                ))}
              </Step>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </SlideShell>
  );
}
