"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Calculator, Cog } from "lucide-react";
import SlideShell, { Disclaimer } from "@/components/ui/SlideShell";
import AcquisitionCalculator from "@/components/demos/AcquisitionCalculator";
import AcquisitionSystemDiagram from "@/components/demos/AcquisitionSystemDiagram";
import { useSlide } from "@/lib/store";

export default function Slide19() {
  const { revealMode, step } = useSlide();
  const [view, setView] = useState<"sim" | "system">("sim");

  useEffect(() => {
    if (revealMode) setView(step >= 2 ? "system" : "sim");
  }, [revealMode, step]);

  return (
    <SlideShell
      number={19}
      kicker="Mesurer et construire son système complet"
      title={"Une acquisition structurée se **mesure**, se **pilote**\net s’**améliore**."}
    >
      <div className="flex h-full flex-col">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex gap-1 rounded-2xl bg-white/70 p-1 ring-1 ring-white">
            {[
              { k: "sim" as const, t: "Simulateur d’acquisition", icon: Calculator },
              { k: "system" as const, t: "Le système complet", icon: Cog },
            ].map((b) => (
              <button
                key={b.k}
                onClick={() => setView(b.k)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-[15px] font-extrabold transition ${
                  view === b.k ? "bg-brand text-white shadow-md" : "text-muted hover:bg-white hover:text-ink"
                }`}
              >
                <b.icon size={16} /> {b.t}
              </button>
            ))}
          </div>
          {view === "sim" ? (
            <Disclaimer>Scénario illustratif · estimations fictives</Disclaimer>
          ) : (
            <span className="text-[15px] font-bold text-muted">Chaque brique alimente la suivante : une machine connectée.</span>
          )}
        </div>
        <div className="min-h-0 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="h-full"
            >
              {view === "sim" ? <AcquisitionCalculator /> : <AcquisitionSystemDiagram />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SlideShell>
  );
}
