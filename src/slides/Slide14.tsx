"use client";

import { motion } from "motion/react";
import { BookOpenCheck, FileText, MessagesSquare, PanelTop, Quote, Video } from "lucide-react";
import SlideShell from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";
import AnimatedSalesFunnel from "@/components/demos/AnimatedSalesFunnel";

const TRUST = [
  { t: "Contenus", icon: FileText },
  { t: "Landing pages", icon: PanelTop },
  { t: "Études de cas", icon: BookOpenCheck },
  { t: "Témoignages", icon: Quote },
  { t: "Vidéos", icon: Video },
  { t: "Échanges commerciaux", icon: MessagesSquare },
];

export default function Slide14() {
  return (
    <SlideShell
      number={14}
      kicker="Le tunnel de vente"
      title={"L’attention seule ne suffit pas. Il faut un parcours\nqui transforme **un inconnu en client**."}
    >
      <div className="flex h-full gap-8">
        <Step n={1} className="shrink-0">
          <AnimatedSalesFunnel />
        </Step>

        <div className="flex flex-1 flex-col gap-5 pt-4">
          <Step n={2}>
            <div className="blue-panel relative overflow-hidden rounded-[28px] p-6 text-white">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
              <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#bfe0ff]">Définition</div>
              <p className="mt-2 text-[25px] font-bold leading-snug">
                Un tunnel de vente est un <span className="text-[#9fd8ff]">parcours stratégique</span> qui accompagne le prospect de la
                découverte jusqu’à la décision d’achat.
              </p>
            </div>
          </Step>

          <Step n={3}>
            <div className="glass rounded-[28px] p-5">
              <div className="text-[17px] font-extrabold text-ink">Pourquoi tous les visiteurs ne deviennent pas clients ?</div>
              <p className="mt-1.5 text-[17px] font-semibold leading-snug text-muted">
                À chaque étape, une partie des visiteurs s’arrête : mauvais moment, mauvais profil, pas encore convaincu. C’est normal.
                L’objectif est d’<b className="text-ink">attirer les bonnes personnes</b> et de <b className="text-ink">réduire les pertes évitables</b>.
              </p>
            </div>
          </Step>

          <Step n={4}>
            <div className="glass-strong rounded-[28px] p-5">
              <div className="text-[17px] font-extrabold text-ink">La confiance se construit avec…</div>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {TRUST.map((t, i) => {
                  const Icon = t.icon;
                  return (
                    <motion.div
                      key={t.t}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.08 }}
                      className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-[15px] font-bold text-ink shadow-sm"
                    >
                      <Icon size={17} className="shrink-0 text-brand" /> {t.t}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </Step>
        </div>
      </div>
    </SlideShell>
  );
}
