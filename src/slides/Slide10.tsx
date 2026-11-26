"use client";

import SlideShell from "@/components/ui/SlideShell";
import LandingPageMockup from "@/components/demos/LandingPageMockup";

export default function Slide10() {
  return (
    <SlideShell
      number={10}
      kicker="L’anatomie d’une landing page qui convertit"
      title={"Votre landing page doit répondre aux questions\nque votre prospect se pose **avant d’agir**."}
    >
      <LandingPageMockup />
    </SlideShell>
  );
}
