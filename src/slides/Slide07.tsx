"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowRight, Calculator, Ship, Sparkles } from "lucide-react";
import SlideShell from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";

type Tag = "resultat" | "confiance" | "delai" | "simplicite";

const TAGS: Record<Tag, { label: string; color: string; bg: string; text: string }> = {
  resultat: { label: "Résultat", color: "#0078e8", bg: "rgba(0,120,232,.14)", text: "Le bénéfice concret que le client obtient." },
  confiance: { label: "Confiance", color: "#16a34a", bg: "rgba(22,163,74,.14)", text: "Les éléments qui rendent la réussite crédible." },
  delai: { label: "Délai", color: "#d97706", bg: "rgba(217,119,6,.16)", text: "Quand et comment les premiers bénéfices arrivent." },
  simplicite: { label: "Simplicité", color: "#7c3aed", bg: "rgba(124,58,237,.14)", text: "Ce qui rend la démarche facile pour le client." },
};

type Seg = { t: string; tag?: Tag };

const EXAMPLES: Record<"comptable" | "transitaire", { label: string; icon: typeof Ship; photo: string; service: string; offer: Seg[] }> = {
  comptable: {
    label: "Cabinet comptable",
    icon: Calculator,
    photo: "/images/secteur-comptable.jpg",
    service: "« Comptabilité, fiscalité et déclarations sociales. »",
    offer: [
      { t: "« " },
      { t: "Reprenez le contrôle de vos finances", tag: "resultat" },
      { t: " grâce à " },
      { t: "un accompagnement comptable structuré", tag: "simplicite" },
      { t: ", " },
      { t: "un tableau de bord mensuel et un suivi de vos échéances", tag: "confiance" },
      { t: ", avec " },
      { t: "une mise en place organisée sur 90 jours", tag: "delai" },
      { t: ". »" },
    ],
  },
  transitaire: {
    label: "Transitaire",
    icon: Ship,
    photo: "/images/secteur-transitaire.jpg",
    service: "« Transit, transport et dédouanement. »",
    offer: [
      { t: "« " },
      { t: "Simplifiez vos opérations d’import-export", tag: "simplicite" },
      { t: ", " },
      { t: "améliorez la visibilité sur vos expéditions", tag: "resultat" },
      { t: " et " },
      { t: "réduisez les risques de blocage", tag: "delai" },
      { t: " grâce à " },
      { t: "une prise en charge coordonnée de vos formalités", tag: "confiance" },
      { t: ". »" },
    ],
  },
};

export default function Slide07() {
  const [ex, setEx] = useState<"comptable" | "transitaire">("comptable");
  const [tag, setTag] = useState<Tag | null>(null);
  const e = EXAMPLES[ex];

  return (
    <SlideShell
      number={7}
      kicker="Application : transformer un service en offre"
      title={"La différenciation commence par la manière\ndont vous **présentez votre valeur**."}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between">
          <div className="flex gap-2 rounded-2xl bg-white/70 p-1 ring-1 ring-white">
            {(Object.keys(EXAMPLES) as (keyof typeof EXAMPLES)[]).map((k, i) => {
              const Icon = EXAMPLES[k].icon;
              return (
                <button
                  key={k}
                  onClick={() => {
                    setEx(k);
                    setTag(null);
                  }}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-[15px] font-extrabold transition ${
                    ex === k ? "bg-brand text-white shadow-md" : "text-muted hover:text-ink"
                  }`}
                >
                  <Icon size={17} /> Exemple {i + 1} — {EXAMPLES[k].label}
                </button>
              );
            })}
          </div>
          <div className="text-[15px] font-bold text-muted">Même expertise. Même métier. Une perception différente.</div>
        </div>

        <div className="mt-5 flex flex-1 items-stretch gap-5">
          {/* Before */}
          <Step n={1} className="w-[430px]">
            <div className="relative flex h-full flex-col rounded-[28px] bg-[#eef1f5] p-7 ring-1 ring-[#d9dee6]">
              <div className="text-[14px] font-extrabold uppercase tracking-[0.16em] text-[#7b8597]">Service classique</div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={ex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 text-[30px] font-bold leading-snug text-[#5b6577]"
                >
                  {e.service}
                </motion.p>
              </AnimatePresence>
              <AnimatePresence mode="wait">
                <motion.div
                  key={ex}
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative mt-5 h-[170px] overflow-hidden rounded-[20px] bg-white p-1.5 shadow-[0_18px_40px_-22px_rgba(7,29,73,.55)] ring-1 ring-white"
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[15px]">
                    <Image src={e.photo} alt={e.label} fill sizes="400px" className="object-cover" />
                    <span className="absolute bottom-2.5 left-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[13px] font-extrabold text-[#5b6577]">
                      <e.icon size={14} /> {e.label}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="mt-auto space-y-2 pt-4 text-[16px] font-semibold text-[#7b8597]">
                <div>• Décrit ce que fait l’entreprise</div>
                <div>• Ressemble à tous les concurrents</div>
                <div>• Pousse le client à comparer les prix</div>
              </div>
            </div>
          </Step>

          <Step n={2} className="flex w-[90px] items-center justify-center" x={-10} y={0}>
            <div className="flex flex-col items-center gap-2">
              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="grid h-16 w-16 place-items-center rounded-full bg-brand text-white shadow-[0_12px_30px_-8px_rgba(0,120,232,.8)]"
              >
                <ArrowRight size={30} />
              </motion.div>
              <span className="text-center text-[13px] font-extrabold uppercase tracking-wider text-brand">Recentrer sur le client</span>
            </div>
          </Step>

          {/* After */}
          <Step n={2} className="flex-1" delay={0.2}>
            <div className="glass-strong relative flex h-full flex-col overflow-hidden rounded-[28px] p-7 ring-2 ring-[#0078e8]/25">
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-sky blur-2xl" />
              <div className="relative flex items-center gap-2 text-[14px] font-extrabold uppercase tracking-[0.16em] text-brand">
                <Sparkles size={17} /> Offre attractive
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={ex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="relative mt-5 text-[32px] font-bold leading-[1.5] text-ink"
                >
                  {e.offer.map((s, i) => {
                    if (!s.tag) return <span key={i}>{s.t}</span>;
                    const T = TAGS[s.tag];
                    const on = tag === null || tag === s.tag;
                    return (
                      <motion.span
                        key={i}
                        animate={{ opacity: on ? 1 : 0.3 }}
                        className="rounded-md px-1 transition-colors"
                        style={{
                          background: tag === s.tag ? T.bg : "transparent",
                          boxShadow: `inset 0 -3px 0 ${T.color}`,
                        }}
                      >
                        {s.t}
                      </motion.span>
                    );
                  })}
                </motion.p>
              </AnimatePresence>

              <div className="relative mt-auto">
                <div className="mb-2 text-[14px] font-bold text-muted">Cliquez sur un levier pour le repérer dans l’offre :</div>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(TAGS) as Tag[]).map((k) => {
                    const T = TAGS[k];
                    const active = tag === k;
                    return (
                      <button
                        key={k}
                        onClick={() => setTag(active ? null : k)}
                        className="rounded-full px-4 py-2 text-[16px] font-extrabold transition"
                        style={{
                          background: active ? T.color : T.bg,
                          color: active ? "#fff" : T.color,
                        }}
                      >
                        {T.label}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 h-[26px] text-[17px] font-semibold text-deep">
                  <AnimatePresence mode="wait">
                    {tag && (
                      <motion.div key={tag} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                        <b style={{ color: TAGS[tag].color }}>{TAGS[tag].label} :</b> {TAGS[tag].text}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </Step>
        </div>
      </div>
    </SlideShell>
  );
}
