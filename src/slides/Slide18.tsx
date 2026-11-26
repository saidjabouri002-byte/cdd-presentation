"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import SlideShell, { Disclaimer } from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";
import FollowUpTimeline, { LeadComparison } from "@/components/demos/FollowUpTimeline";

const PRINCIPLES = [
  "Répondre rapidement",
  "Comprendre avant de proposer",
  "Personnaliser les échanges",
  "Traiter les objections",
  "Respecter les préférences du prospect",
  "Ne rien perdre par manque d’organisation",
];

export default function Slide18() {
  return (
    <SlideShell
      number={18}
      kicker="Le suivi commercial et la conversion"
      title={"Générer des leads n’est que le début.\nLa vente dépend aussi de **la qualité du suivi**."}
    >
      <div className="flex h-full flex-col gap-4">
        <FollowUpTimeline />
        <div className="flex min-h-0 flex-1 gap-5">
          <Step n={4} className="flex-1">
            <div className="glass h-full rounded-[24px] p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[16px] font-extrabold text-ink">Deux leads fictifs, deux suivis</span>
                <Disclaimer>Séquence illustrative · le suivi augmente les chances, sans garantir la vente</Disclaimer>
              </div>
              <LeadComparison />
            </div>
          </Step>
          <Step n={4} delay={0.2} className="w-[430px] shrink-0">
            <div className="blue-panel h-full rounded-[24px] p-5 text-white">
              <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#bfe0ff]">Principes clés</div>
              <div className="mt-3 space-y-2">
                {PRINCIPLES.map((p, i) => (
                  <motion.div
                    key={p}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="flex items-center gap-2.5 text-[17px] font-bold"
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-brand">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    {p}
                  </motion.div>
                ))}
              </div>
            </div>
          </Step>
        </div>
      </div>
    </SlideShell>
  );
}
