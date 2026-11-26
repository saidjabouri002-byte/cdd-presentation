"use client";

import SlideShell from "@/components/ui/SlideShell";
import OfferPackagingBuilder from "@/components/demos/OfferPackagingBuilder";

export default function Slide08() {
  return (
    <SlideShell
      number={8}
      kicker="Le packaging de l’offre"
      title={"Une bonne offre doit être structurée pour être facilement\n**comprise, évaluée et achetée**."}
    >
      <OfferPackagingBuilder />
    </SlideShell>
  );
}
