"use client";

import { motion } from "motion/react";
import { CalendarCheck, GraduationCap, Award, BadgeCheck, MessageSquare, Repeat, Share2, ThumbsUp, TrendingUp, MousePointerClick } from "lucide-react";
import SlideShell from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";
import { LinkedInLogo } from "@/components/ui/BrandIcons";

const PILLARS = [
  { k: "Contenu éducatif", d: "Expliquer les problèmes et les solutions", icon: GraduationCap, color: "#0ea5e9", stage: "Découverte", post: "3 erreurs qui réduisent la rentabilité de votre entreprise" },
  { k: "Contenu d’autorité", d: "Démontrer votre expertise", icon: Award, color: "#0078e8", stage: "Intérêt", post: "Comment lire votre tableau de bord financier ?" },
  { k: "Contenu de preuve", d: "Présenter résultats et expériences", icon: BadgeCheck, color: "#073b91", stage: "Confiance", post: "Comment nous avons structuré le suivi financier d’une PME" },
  { k: "Contenu de conversion", d: "Inviter à passer à l’action", icon: MousePointerClick, color: "#16a34a", stage: "Action", post: "Réservez votre diagnostic comptable" },
];

function Visual({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="relative h-full overflow-hidden bg-gradient-to-br from-[#0b84ff] to-[#073b91] p-3 text-white">
        <div className="text-[44px] font-extrabold leading-none">3</div>
        <div className="text-[14px] font-extrabold leading-tight">erreurs qui coûtent cher</div>
        <div className="absolute bottom-2 right-3 flex gap-1">
          {[0, 1, 2, 3].map((k) => (
            <span key={k} className={`h-1.5 rounded-full ${k === 0 ? "w-4 bg-white" : "w-1.5 bg-white/50"}`} />
          ))}
        </div>
        <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10" />
        <div className="absolute bottom-2 left-3 text-[10px] font-bold text-white/70">Carrousel · 1/4</div>
      </div>
    );
  if (i === 1)
    return (
      <div className="h-full bg-[#f4f8fd] p-3">
        <div className="grid grid-cols-3 gap-1.5">
          {["CA", "Marge", "Tréso"].map((x, k) => (
            <div key={x} className="rounded-md bg-white p-1.5 shadow-sm">
              <div className="text-[9px] font-bold text-muted">{x}</div>
              <div className={`mt-0.5 h-1.5 rounded-full ${k === 2 ? "bg-good" : "bg-brand"}`} style={{ width: `${60 + k * 12}%` }} />
            </div>
          ))}
        </div>
        <svg viewBox="0 0 200 60" className="mt-2 h-[58px] w-full">
          <motion.path
            d="M0 50 L30 42 L60 46 L90 30 L120 34 L150 18 L200 10"
            fill="none"
            stroke="#0078e8"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, delay: 0.8 }}
          />
        </svg>
      </div>
    );
  if (i === 2)
    return (
      <div className="flex h-full items-center gap-2 bg-[#f4f8fd] p-3">
        <div className="flex-1 rounded-lg bg-white p-2 shadow-sm">
          <div className="text-[9px] font-extrabold uppercase text-bad">Avant</div>
          <div className="mt-1 text-[11px] font-bold text-ink">Pièces dispersées, suivi au cas par cas</div>
        </div>
        <TrendingUp className="shrink-0 text-brand" size={20} />
        <div className="flex-1 rounded-lg bg-white p-2 shadow-sm ring-1 ring-green-200">
          <div className="text-[9px] font-extrabold uppercase text-good">Après</div>
          <div className="mt-1 text-[11px] font-bold text-ink">Tableau de bord mensuel & échéancier</div>
        </div>
      </div>
    );
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#ecfdf3] to-[#dcfce7] p-3">
      <div className="grid grid-cols-5 gap-1">
        {Array.from({ length: 10 }).map((_, k) => (
          <span key={k} className={`grid h-5 w-5 place-items-center rounded text-[8px] font-bold ${k === 6 ? "bg-good text-white" : "bg-white text-muted"}`}>
            {k + 10}
          </span>
        ))}
      </div>
      <motion.span
        animate={{ scale: [1, 1.07, 1] }}
        transition={{ duration: 1.4, repeat: Infinity }}
        className="flex items-center gap-1 rounded-full bg-good px-3 py-1 text-[11px] font-extrabold text-white"
      >
        <CalendarCheck size={12} /> Réserver un créneau
      </motion.span>
    </div>
  );
}

export default function Slide12() {
  return (
    <SlideShell
      number={12}
      kicker="Attirer grâce au contenu organique"
      title={"Votre contenu doit attirer les bonnes personnes,\ndémontrer votre expertise et **créer la confiance**."}
    >
      <div className="flex h-full flex-col">
        <div className="grid grid-cols-4 gap-5">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <Step key={p.k} n={i + 1} delay={0.2 + i * 0.12}>
                <div className="mb-2 flex items-center gap-2">
                  <span className="grid h-9 w-9 place-items-center rounded-xl text-white" style={{ background: p.color }}>
                    <Icon size={18} />
                  </span>
                  <div>
                    <div className="text-[17px] font-extrabold leading-tight text-ink">
                      {i + 1}. {p.k}
                    </div>
                    <div className="text-[13px] font-semibold text-muted">{p.d}</div>
                  </div>
                </div>
                <motion.div whileHover={{ y: -4 }} className="overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-22px_rgba(7,59,145,.5)] ring-1 ring-[#e3eaf3]">
                  <div className="flex items-center gap-2 px-3 pt-3">
                    <div className="grid h-8 w-8 place-items-center rounded-full bg-deep text-[11px] font-extrabold text-white">AE</div>
                    <div className="flex-1">
                      <div className="text-[12px] font-extrabold text-ink">Atlas Expertise Comptable</div>
                      <div className="text-[10px] font-semibold text-muted">Cabinet comptable · Tanger</div>
                    </div>
                    <LinkedInLogo size={16} />
                  </div>
                  <div className="px-3 py-2 text-[15.5px] font-bold leading-snug text-ink min-h-[64px]">{p.post}</div>
                  <div className="h-[175px]">
                    <Visual i={i} />
                  </div>
                  <div className="flex justify-between border-t border-[#eef2f7] px-3 py-2 text-[11px] font-bold text-muted">
                    <span className="flex items-center gap-1"><ThumbsUp size={12} /> J’aime</span>
                    <span className="flex items-center gap-1"><MessageSquare size={12} /> Commenter</span>
                    <span className="flex items-center gap-1"><Repeat size={12} /> Republier</span>
                    <span className="flex items-center gap-1"><Share2 size={12} /> Envoyer</span>
                  </div>
                </motion.div>
                <div className="flex justify-center">
                  <svg width="20" height="44">
                    <motion.line
                      x1="10"
                      y1="0"
                      x2="10"
                      y2="44"
                      stroke={p.color}
                      strokeWidth="3"
                      strokeDasharray="5 5"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.8 + i * 0.2 }}
                    />
                  </svg>
                </div>
              </Step>
            );
          })}
        </div>

        {/* Progression bar */}
        <Step n={5} className="relative">
          <div className="grid grid-cols-4 gap-0 overflow-hidden rounded-2xl shadow-[0_18px_40px_-22px_rgba(7,59,145,.5)]">
            {PILLARS.map((p, i) => (
              <motion.div
                key={p.stage}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.25 }}
                className="relative flex items-center justify-center py-4 text-[22px] font-extrabold text-white"
                style={{ background: p.color, clipPath: i < 3 ? "polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%)" : undefined, marginRight: i < 3 ? -22 : 0, paddingLeft: i ? 22 : 0, zIndex: 4 - i }}
              >
                {p.stage}
              </motion.div>
            ))}
          </div>
          <div className="mt-2 text-center text-[15px] font-semibold text-muted">
            Chaque type de contenu fait avancer le prospect d’une étape de confiance · <i>Publications fictives à titre d’exemple</i>
          </div>
        </Step>
      </div>
    </SlideShell>
  );
}
