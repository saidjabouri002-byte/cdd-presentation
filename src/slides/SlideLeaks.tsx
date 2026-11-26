"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { ArrowRight, CalendarCheck, Droplet, Eye, Handshake, MessageSquareQuote, MousePointerClick, SearchCheck, UserPlus, Wrench } from "lucide-react";
import SlideShell, { Disclaimer } from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";
import { CountUp } from "@/components/ui/AnimatedKPI";

const STAGES = [
  {
    label: "Visiteurs",
    v: 1000,
    icon: Eye,
    symptom: "Peu de visiteurs",
    action: "Optimiser l’attention",
    causes: ["Visibilité insuffisante auprès de la cible", "Un seul canal d’acquisition", "Publication irrégulière"],
    fixes: ["Diversifier les canaux", "Publier avec régularité", "Tester une campagne ciblée"],
  },
  {
    label: "Leads",
    v: 100,
    icon: UserPlus,
    symptom: "Peu de leads",
    action: "Optimiser l’offre et la landing page",
    causes: ["Promesse floue ou peu différenciante", "Manque de preuves", "Appel à l’action peu visible"],
    fixes: ["Clarifier la promesse", "Ajouter des preuves authentiques", "Simplifier le formulaire"],
  },
  {
    label: "Prospects qualifiés",
    v: 50,
    icon: SearchCheck,
    symptom: "Leads non qualifiés",
    action: "Optimiser le ciblage",
    causes: ["Audience trop large", "Message trop générique", "Aucune question de qualification"],
    fixes: ["Affiner le client idéal", "Parler d’un problème précis", "Ajouter 2–3 questions au formulaire"],
  },
  {
    label: "Rendez-vous",
    v: 25,
    icon: CalendarCheck,
    symptom: "Peu de rendez-vous",
    action: "Optimiser la qualification et le suivi",
    causes: ["Réponse tardive", "Pas de relance organisée", "Prise de rendez-vous compliquée"],
    fixes: ["Répondre rapidement", "Mettre en place une séquence de suivi", "Proposer un agenda en ligne"],
  },
  {
    label: "Clients",
    v: 5,
    icon: Handshake,
    symptom: "Peu de ventes",
    action: "Optimiser le processus commercial",
    causes: ["Besoin mal compris en rendez-vous", "Objections non traitées", "Proposition non relancée"],
    fixes: ["Structurer l’entretien de découverte", "Préparer les réponses aux objections", "Relancer chaque proposition"],
  },
];

const FW = 600;
const BAND = 82;
const GAP = 10;
const widthAt = (k: number) => FW - k * 92;

export default function SlideLeaks() {
  const [sel, setSel] = useState(1);
  const reduce = useReducedMotion();
  const s = STAGES[sel];

  return (
    <SlideShell
      kicker="Où perdez-vous vos clients ?"
      title={"Avant d’investir davantage, identifiez\nles **points de blocage** de votre système."}
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 gap-8">
          {/* Funnel */}
          <Step n={1} className="relative shrink-0" style={{ width: FW + 150 }}>
            <div className="mb-2 flex items-center gap-2 text-[14px] font-bold text-muted">
              <MousePointerClick size={16} className="text-brand" /> Cliquez sur une étape pour la diagnostiquer
            </div>
            <div className="relative">
              {STAGES.map((st, k) => {
                const top = k * (BAND + GAP);
                const w1 = widthAt(k);
                const w2 = widthAt(k + 1);
                const inset = (w1 - w2) / 2;
                const active = sel === k;
                const Icon = st.icon;
                const lost = k < STAGES.length - 1 ? st.v - STAGES[k + 1].v : 0;
                return (
                  <div key={st.label}>
                    <motion.button
                      initial={{ opacity: 0, scaleX: 0.7 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      transition={{ delay: 0.2 + k * 0.12, duration: 0.45 }}
                      onClick={() => setSel(k)}
                      className="absolute flex items-center justify-center gap-3 text-white transition-[filter]"
                      style={{
                        top,
                        left: (FW - w1) / 2,
                        width: w1,
                        height: BAND,
                        clipPath: `polygon(0 0, 100% 0, calc(100% - ${inset}px) 100%, ${inset}px 100%)`,
                        background: active
                          ? "linear-gradient(135deg,#1a8cff,#073b91)"
                          : `linear-gradient(135deg, rgba(58,155,255,${0.45 + k * 0.1}), rgba(7,59,145,${0.55 + k * 0.1}))`,
                        filter: active ? "drop-shadow(0 10px 20px rgba(0,120,232,.5))" : undefined,
                      }}
                      aria-label={`Étape ${st.label}`}
                    >
                      <Icon size={24} className="opacity-90" />
                      <span className="text-[30px] font-extrabold tabular-nums leading-none">
                        <CountUp value={st.v} duration={1.3} />
                      </span>
                      <span className="text-[17px] font-bold">{st.label.toLowerCase()}</span>
                    </motion.button>
                    {active && (
                      <motion.span
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        className="absolute h-[3px] origin-left rounded-full bg-brand"
                        style={{ top: top + BAND / 2, left: (FW + w1) / 2 + 4, width: FW + 150 - (FW + w1) / 2 + 30 }}
                      />
                    )}
                    {lost > 0 && (
                      <div className="absolute flex items-center gap-1.5" style={{ top: top + BAND - 12, left: (FW + w2) / 2 + 18 }}>
                        <span className="relative grid h-7 w-7 place-items-center">
                          <Droplet size={22} className="fill-bad text-bad" />
                          {!reduce && (
                            <motion.span
                              className="absolute left-1/2 top-5 h-2 w-2 -translate-x-1/2 rounded-full bg-bad"
                              animate={{ y: [0, 22], opacity: [1, 0] }}
                              transition={{ duration: 1.1, repeat: Infinity, delay: k * 0.3 }}
                            />
                          )}
                        </span>
                        <span className="rounded-full bg-red-50 px-2 py-0.5 text-[14px] font-extrabold tabular-nums text-bad ring-1 ring-red-200">
                          −{lost}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
              <div style={{ height: STAGES.length * (BAND + GAP) }} />
            </div>
          </Step>

          {/* Diagnostic */}
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <Step n={2}>
              <div className="glass rounded-[24px] p-3">
                {STAGES.map((st, k) => (
                  <button
                    key={st.symptom}
                    onClick={() => setSel(k)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition ${sel === k ? "bg-white shadow-sm ring-2 ring-brand" : "hover:bg-white/70"}`}
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-bad" />
                    <span className="w-[210px] shrink-0 text-[16px] font-extrabold text-ink">{st.symptom}</span>
                    <ArrowRight size={16} className="shrink-0 text-brand" />
                    <span className="text-[16px] font-bold text-deep">{st.action}</span>
                  </button>
                ))}
              </div>
            </Step>

            <Step n={3} className="min-h-0 flex-1">
              <div className="glass-strong relative h-full overflow-hidden rounded-[24px] p-5">
                <AnimatePresence mode="wait">
                  <motion.div key={sel} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-bad">Point de blocage · étape {sel + 1}</div>
                        <div className="text-[26px] font-extrabold text-ink">{s.symptom}</div>
                      </div>
                      <span className="flex items-center gap-2 rounded-2xl bg-brand px-4 py-2 text-[16px] font-extrabold text-white">
                        <Wrench size={17} /> {s.action}
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-4">
                      <div>
                        <div className="mb-1.5 text-[13px] font-extrabold uppercase tracking-wider text-muted">Causes possibles</div>
                        {s.causes.map((c) => (
                          <div key={c} className="mb-1.5 flex items-center gap-2 rounded-lg bg-red-50 px-3 py-1.5 text-[15px] font-semibold text-ink">
                            <span className="h-2 w-2 shrink-0 rounded-full bg-bad" /> {c}
                          </div>
                        ))}
                      </div>
                      <div>
                        <div className="mb-1.5 text-[13px] font-extrabold uppercase tracking-wider text-muted">Actions recommandées</div>
                        {s.fixes.map((c) => (
                          <div key={c} className="mb-1.5 flex items-center gap-2 rounded-lg bg-green-50 px-3 py-1.5 text-[15px] font-semibold text-ink">
                            <span className="h-2 w-2 shrink-0 rounded-full bg-good" /> {c}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Step>
          </div>
        </div>

        <Step n={3} delay={0.2}>
          <div className="mt-3 flex items-center justify-between gap-4 rounded-2xl bg-navy px-6 py-3">
            <p className="flex items-center gap-3 text-[18px] font-bold text-white">
              <MessageSquareQuote size={21} className="shrink-0 text-[#7cc0ff]" />
              <span>
                « Identifiez et corrigez vos points de blocage <span className="text-[#7cc0ff]">avant d’augmenter votre budget d’acquisition</span>. »
              </span>
            </p>
            <Disclaimer className="shrink-0">Exemple fictif à des fins pédagogiques.</Disclaimer>
          </div>
        </Step>
      </div>
    </SlideShell>
  );
}
