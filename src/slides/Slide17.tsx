"use client";

import SlideShell from "@/components/ui/SlideShell";
import CRMPipelineDemo from "@/components/demos/CRMPipelineDemo";

export default function Slide17() {
  return (
    <SlideShell
      number={17}
      kicker="CRM : centraliser vos opportunités"
      title={"Sans gestion des prospects, une entreprise risque\nde perdre des ventes **qu’elle aurait pu conclure**."}
      titleClass="text-[40px] leading-[1.08]"
    >
      <CRMPipelineDemo />
      <div className="absolute -bottom-9 left-0 text-[12.5px] font-semibold text-muted">
        Glissez-déposez une carte · cliquez pour ouvrir la fiche · données 100 % fictives
      </div>
    </SlideShell>
  );
}
