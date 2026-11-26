"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowUp } from "lucide-react";
import SlideShell, { Disclaimer } from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";
import ValueEquationSimulator from "@/components/demos/ValueEquationSimulator";

function Term({ label, up, delay }: { label: string; up: boolean; delay: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: up ? 14 : -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-[24px] font-extrabold ${
        up ? "bg-green-50 text-good ring-1 ring-green-200" : "bg-sky text-deep ring-1 ring-[#0078e8]/20"
      }`}
    >
      {label}
      <motion.span
        animate={{ y: up ? [0, -5, 0] : [0, 5, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: delay + 0.6 }}
        className={`grid h-7 w-7 place-items-center rounded-full text-white ${up ? "bg-good" : "bg-brand"}`}
      >
        {up ? <ArrowUp size={16} strokeWidth={3} /> : <ArrowDown size={16} strokeWidth={3} />}
      </motion.span>
    </motion.span>
  );
}

export default function Slide06() {
  return (
    <SlideShell
      number={6}
      kicker="Construire une offre attractive"
      title={"Un service décrit ce que vous faites.\nUne offre attractive explique **pourquoi vous choisir**."}
    >
      <div className="flex h-full flex-col gap-4">
        <Step n={1}>
          <div className="glass flex items-center gap-8 rounded-[28px] px-8 py-5">
            <div className="shrink-0">
              <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-brand">L’équation de valeur</div>
              <div className="mt-1 text-[34px] font-extrabold leading-tight text-navy">
                Valeur
                <br />
                perçue =
              </div>
            </div>
            <div className="flex flex-1 flex-col items-center gap-2">
              <div className="flex items-center gap-3">
                <Term label="Résultat désiré" up delay={0.5} />
                <span className="text-[30px] font-extrabold text-muted">×</span>
                <Term label="Probabilité perçue de réussite" up delay={0.7} />
              </div>
              <motion.div
                className="h-[5px] w-full rounded-full bg-navy"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.35, duration: 0.6 }}
              />
              <div className="flex items-center gap-3">
                <Term label="Délai d’obtention" up={false} delay={0.9} />
                <span className="text-[30px] font-extrabold text-muted">×</span>
                <Term label="Effort et sacrifices" up={false} delay={1.1} />
              </div>
            </div>
            <div className="w-[260px] shrink-0 text-[15px] font-semibold leading-snug text-muted">
              <span className="font-extrabold text-good">↑ Augmenter</span> le haut,{" "}
              <span className="font-extrabold text-brand">↓ réduire</span> le bas : la valeur perçue monte{" "}
              <b className="text-ink">sans baisser votre prix</b>.
              <div className="mt-2 text-[12px] text-[#8a99b2]">Inspiré de la « Value Equation » d’Alex Hormozi</div>
            </div>
          </div>
        </Step>

        <Step n={2} className="min-h-0 flex-1">
          <div className="flex h-full flex-col">
            <div className="mb-2 flex items-center justify-between">
              <div className="text-[18px] font-extrabold text-ink">Simulateur : jouez avec les 4 leviers</div>
              <Disclaimer>Modèle pédagogique — pas une mesure scientifique</Disclaimer>
            </div>
            <div className="min-h-0 flex-1">
              <ValueEquationSimulator />
            </div>
          </div>
        </Step>
      </div>
    </SlideShell>
  );
}
