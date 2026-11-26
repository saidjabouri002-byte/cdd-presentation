"use client";

import { motion } from "motion/react";
import { CalendarCheck, Check, Globe, MousePointer2, Target } from "lucide-react";
import SlideShell from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";

function BrowserFrame({ url, children, accent }: { url: string; children: React.ReactNode; accent?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-24px_rgba(7,59,145,.45)] ${accent ? "ring-2 ring-brand" : "ring-1 ring-[#dfe7f1]"}`}>
      <div className="flex items-center gap-2 border-b border-[#eef2f7] bg-[#f7f9fc] px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <div className="ml-2 flex-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-[#8a97ab] ring-1 ring-[#e6ecf3]">{url}</div>
      </div>
      <div className="relative h-[325px]">{children}</div>
    </div>
  );
}

const Bar = ({ w, h = 8, c = "#e3eaf3", className = "" }: { w: string; h?: number; c?: string; className?: string }) => (
  <div className={`rounded-full ${className}`} style={{ width: w, height: h, background: c }} />
);

function Visitor({ left, top, duration, label }: { left: string[]; top: string[]; duration: number; label?: string }) {
  return (
    <motion.div
      className="pointer-events-none absolute z-10"
      initial={{ left: left[0], top: top[0] }}
      animate={{ left, top }}
      transition={{ duration, repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut" }}
    >
      <MousePointer2 size={26} className="fill-[#ff7a1a] text-white drop-shadow" />
      {label && (
        <span className="absolute left-6 top-5 whitespace-nowrap rounded-full bg-[#ff7a1a] px-2 py-0.5 text-[11px] font-extrabold text-white">
          {label}
        </span>
      )}
    </motion.div>
  );
}

function WebsiteWire() {
  return (
    <BrowserFrame url="www.cabinet-atlas.ma">
      <div className="flex items-center justify-between px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-6 w-6 rounded-md bg-deep" />
          <Bar w="70px" c="#cfd9e6" />
        </div>
        <div className="flex gap-3 text-[11px] font-bold text-[#6b778b]">
          {["Accueil", "Le cabinet", "Services ▾", "Équipe", "Blog", "Contact"].map((m) => (
            <span key={m} className="rounded px-1.5 py-0.5 ring-1 ring-[#e3eaf3]">
              {m}
            </span>
          ))}
        </div>
      </div>
      <div className="mx-5 rounded-xl bg-gradient-to-r from-[#eaf2fb] to-[#f5f8fc] p-4">
        <Bar w="60%" h={12} c="#c7d4e4" />
        <Bar w="40%" className="mt-2" />
      </div>
      <div className="mx-5 mt-3 grid grid-cols-3 gap-3">
        {["Comptabilité", "Fiscalité", "Juridique", "Paie", "Audit", "Création"].map((s) => (
          <div key={s} className="rounded-lg bg-[#f5f8fc] p-2.5 ring-1 ring-[#e8eef5]">
            <div className="text-[11px] font-extrabold text-[#6b778b]">{s}</div>
            <Bar w="80%" h={5} className="mt-1.5" />
          </div>
        ))}
      </div>
      <div className="mx-5 mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-[#f5f8fc] p-2.5 text-[11px] font-bold text-[#8a97ab]">Actualités · Blog</div>
        <div className="rounded-lg bg-[#f5f8fc] p-2.5 text-[11px] font-bold text-[#8a97ab]">Nos références</div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 bg-[#eef2f7] px-5 py-2 text-[10px] font-bold text-[#8a97ab]">Mentions · Plan du site · Carrières · Contact</div>
      <Visitor
        duration={7}
        left={["20%", "62%", "72%", "30%", "52%", "80%", "15%", "60%", "95%"]}
        top={["40%", "12%", "50%", "70%", "12%", "62%", "80%", "92%", "40%"]}
        label="Où cliquer ?"
      />
    </BrowserFrame>
  );
}

function LandingWire() {
  return (
    <BrowserFrame url="atlas-conseil.ma/diagnostic" accent>
      <div className="flex h-full flex-col items-center gap-2.5 px-8 py-4">
        <div className="w-full rounded-xl bg-gradient-to-r from-[#0078e8] to-[#073b91] p-4 text-white">
          <div className="text-[14px] font-extrabold leading-tight">Reprenez le contrôle de vos finances en 90 jours</div>
          <div className="mt-1 text-[11px] text-white/80">Pour les dirigeants de PME de services à Tanger</div>
        </div>
        {["Vos problèmes", "La transformation", "Notre méthode", "Preuves"].map((s, i) => (
          <div key={s} className="flex w-full items-center gap-2 rounded-lg bg-[#f2f7fd] px-3 py-2 ring-1 ring-[#e1ecf9]">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-sky text-[10px] font-extrabold text-brand">{i + 1}</span>
            <span className="text-[12px] font-extrabold text-deep">{s}</span>
            <Bar w="40%" h={5} className="ml-auto" />
          </div>
        ))}
        <motion.div
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="mt-1 flex items-center gap-2 rounded-full bg-good px-5 py-2 text-[13px] font-extrabold text-white shadow-[0_10px_24px_-10px_rgba(22,163,74,.9)]"
        >
          <CalendarCheck size={15} /> Réserver un diagnostic
        </motion.div>
      </div>
      <svg className="pointer-events-none absolute inset-0 h-full w-full">
        <line x1="50%" y1="18%" x2="50%" y2="84%" stroke="#0078e8" strokeWidth="2" className="dash-flow" opacity=".4" />
      </svg>
      <Visitor duration={4.2} left={["48%", "48%", "48%", "48%", "53%"]} top={["14%", "35%", "55%", "72%", "86%"]} label="Je réserve" />
    </BrowserFrame>
  );
}

export default function Slide09() {
  return (
    <SlideShell
      number={9}
      kicker="Où présenter votre offre ?"
      title={"Un site internet présente votre entreprise.\nUne landing page **guide vers une action précise**."}
    >
      <div className="flex h-full items-start gap-6">
        <Step n={1} className="flex-1">
          <div className="mb-3 flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e8eef6] text-[#5b6b86]">
              <Globe size={19} />
            </span>
            <span className="text-[22px] font-extrabold text-ink">Site internet</span>
            <span className="chip ml-auto bg-white/80 text-muted">Présenter l’entreprise</span>
          </div>
          <WebsiteWire />
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
            {["Plusieurs pages", "Plusieurs prestations", "Plusieurs objectifs", "Navigation libre", "Présentation générale"].map((t) => (
              <div key={t} className="flex items-center gap-2 text-[16px] font-semibold text-muted">
                <span className="h-2 w-2 rounded-full bg-[#9aa8bc]" />
                {t}
              </div>
            ))}
          </div>
        </Step>

        <Step n={1} delay={0.2} className="flex w-[64px] flex-col items-center pt-[190px]">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-navy text-[18px] font-extrabold text-white shadow-lg">VS</div>
        </Step>

        <Step n={2} className="flex-1">
          <div className="mb-3 flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white">
              <Target size={19} />
            </span>
            <span className="text-[22px] font-extrabold text-ink">Landing page</span>
            <span className="chip ml-auto bg-brand text-white">Convertir le visiteur</span>
          </div>
          <LandingWire />
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
            {["Une cible prioritaire", "Une offre principale", "Un message structuré", "Un parcours guidé", "Un objectif de conversion"].map((t) => (
              <div key={t} className="flex items-center gap-2 text-[16px] font-bold text-ink">
                <Check size={17} strokeWidth={3} className="text-good" />
                {t}
              </div>
            ))}
          </div>
        </Step>
      </div>
      <Step n={3} className="absolute bottom-0 left-0 right-0">
        <div className="rounded-2xl bg-navy/95 px-6 py-3 text-center text-[17px] font-semibold text-white">
          Le site n’est pas inutile : il <b className="text-[#7cc0ff]">rassure et présente</b>. La landing page{" "}
          <b className="text-[#7cc0ff]">réduit les distractions</b> pour mener à une seule action.
        </div>
      </Step>
    </SlideShell>
  );
}
