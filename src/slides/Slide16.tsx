"use client";

import { ShieldCheck } from "lucide-react";
import SlideShell from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";
import LeadCaptureDemo, { LeadFlowDiagram } from "@/components/demos/LeadCaptureDemo";

export default function Slide16() {
  return (
    <SlideShell
      number={16}
      kicker="La collecte de leads"
      title={"Une audience que vous ne pouvez pas recontacter,\nce sont des **opportunités potentiellement perdues**."}
    >
      <div className="flex h-full gap-6">
        <div className="flex w-[860px] shrink-0 flex-col gap-3">
          <Step n={1}>
            <div className="glass rounded-[24px] px-6 py-4">
              <span className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-brand">Un lead, c’est…</span>
              <p className="mt-1 text-[20px] font-bold leading-snug text-ink">
                une personne qui a <span className="text-brand">manifesté un intérêt</span> pour votre entreprise et dont vous avez{" "}
                <span className="text-brand">les coordonnées</span> pour poursuivre la relation.
              </p>
            </div>
          </Step>
          <Step n={2} className="flex-1">
            <LeadFlowDiagram />
          </Step>
          <Step n={2} delay={0.3}>
            <div className="flex items-center gap-2 rounded-2xl bg-green-50 px-4 py-2.5 text-[15px] font-semibold text-[#14532d] ring-1 ring-green-200">
              <ShieldCheck size={18} className="shrink-0 text-good" />
              <span>
                Une collecte <b>transparente</b>, <b>pertinente</b> et conforme aux règles de protection des données (au Maroc : loi 09-08 / CNDP).
              </span>
            </div>
          </Step>
        </div>
        <Step n={3} className="min-w-0 flex-1">
          <LeadCaptureDemo />
        </Step>
      </div>
    </SlideShell>
  );
}
