"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  Building2,
  CalendarDays,
  Globe2,
  GraduationCap,
  Handshake,
  HelpCircle,
  MapPin,
  Mic2,
  Network,
  Plane,
  Smile,
  Sparkles,
  Landmark,
  Users,
} from "lucide-react";
import { CddLogo } from "@/components/ui/Logo";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const SPEAKERS = [
  { topic: "Développement des Soft Skills", name: "Abdessamad Oustachne", icon: Users },
  { topic: "Sensibilisation à la santé bucco-dentaire", name: "Dr Marwa Fourka", icon: Smile },
  { topic: "Architecture", name: "Youssef Bennani", icon: Building2 },
  { topic: "Présentation de l’offre Saham Banque", name: "Khalid Hachimi", icon: Landmark },
];

type EventItem = {
  name: string;
  /** null = not confirmed on the official website */
  date: string | null;
  place: string;
  desc: string;
  logo?: { src: string; w: number; h: number; dark?: boolean };
};

// Dates checked on the official websites (Nov. 2026):
// digitalnow.ma · emecexpo.com · gitex.com · dohaforum.org · ifema.es/fitur.
// MOTTEX: no official website found → dates "À confirmer" (logo provided by the organiser of the session).
const NATIONAL: EventItem[] = [
  {
    name: "Digital Now 2026",
    date: "16 – 18 déc. 2026",
    place: "Casablanca",
    desc: "Intelligence artificielle, transformation digitale et networking B2B.",
    logo: { src: "/images/events/digital-now.png", w: 747, h: 246, dark: true },
  },
  {
    name: "EMEC EXPO",
    date: "2 – 4 déc. 2027 · prochaine édition",
    place: "Casablanca",
    desc: "Innovation, technologies et solutions digitales.",
    logo: { src: "/images/events/emec-expo.png", w: 500, h: 130 },
  },
  {
    name: "MOTTEX 2026",
    date: null,
    place: "Casablanca",
    desc: "Tourisme, investissements et rencontres professionnelles.",
    logo: { src: "/images/events/mottex.png", w: 121, h: 90, dark: true },
  },
];

const INTERNATIONAL: EventItem[] = [
  {
    name: "GITEX Global 2026",
    date: "7 – 11 déc. 2026",
    place: "Dubaï, Émirats arabes unis",
    desc: "Technologies, intelligence artificielle et innovation.",
    logo: { src: "/images/events/gitex-global.png", w: 650, h: 284 },
  },
  {
    name: "Doha Forum 2026",
    date: "5 – 6 déc. 2026",
    place: "Doha, Qatar",
    desc: "Leadership, économie et coopération internationale.",
    logo: { src: "/images/events/doha-forum.webp", w: 520, h: 229, dark: true },
  },
  {
    name: "FITUR 2027",
    date: "20 – 24 janv. 2027",
    place: "Madrid, Espagne",
    desc: "Tourisme international, investissements et rencontres B2B.",
    logo: { src: "/images/events/fitur.svg", w: 97.5, h: 31.51 },
  },
];

const GOALS = [
  { t: "Développer nos compétences", icon: GraduationCap },
  { t: "Renforcer notre réseau", icon: Network },
  { t: "Créer des opportunités d’affaires", icon: Handshake },
  { t: "S’ouvrir à l’international", icon: Plane },
];

/* ------------------------------------------------------------------ */
/*  Small pieces                                                       */
/* ------------------------------------------------------------------ */

const ease = [0.22, 1, 0.36, 1] as const;

function MoroccoFlag({ className = "" }: { className?: string }) {
  // Red field with the green interlaced pentagram (seal of Solomon)
  const pts = Array.from({ length: 5 }, (_, i) => {
    const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5;
    return `${15 + 6.2 * Math.cos(a)},${10.4 + 6.2 * Math.sin(a)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 30 20" className={`overflow-hidden rounded-[3px] shadow-sm ring-1 ring-black/10 ${className}`} aria-label="Drapeau du Maroc">
      <rect width="30" height="20" fill="#c1272d" />
      <polygon points={pts} fill="none" stroke="#006233" strokeWidth="1.1" strokeLinejoin="miter" />
    </svg>
  );
}

function ColumnHead({ icon, title, hint, delay, badge }: { icon: React.ReactNode; title: string; hint: string; delay: number; badge?: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease }}
      className="mb-3 flex items-center gap-3"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand text-white shadow-[0_10px_22px_-10px_rgba(0,120,232,.9)]">
        {icon}
      </span>
      <div className="min-w-0">
        <div className="flex items-center gap-2.5 text-[22px] font-extrabold leading-tight text-ink">
          {title}
          {badge}
        </div>
        <div className="text-[13px] font-bold uppercase tracking-[0.12em] text-muted">{hint}</div>
      </div>
    </motion.div>
  );
}

function EventCard({ e, i, base }: { e: EventItem; i: number; base: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: base + i * 0.12, ease }}
      className="glass-strong flex min-h-0 flex-1 items-center gap-4 rounded-[22px] p-3.5"
    >
      {/* logo tile */}
      <div
        className={`grid h-[84px] w-[132px] shrink-0 place-items-center rounded-2xl px-3 ${
          e.logo ? (e.logo.dark ? "bg-navy" : "bg-white ring-1 ring-[#e6ecf3]") : "border-2 border-dashed border-[#c9d6e6] bg-white/60"
        }`}
      >
        {e.logo ? (
          <Image
            src={e.logo.src}
            alt={`Logo ${e.name}`}
            width={e.logo.w}
            height={e.logo.h}
            className="h-auto max-h-[60px] w-auto max-w-[108px] object-contain"
          />
        ) : (
          <span className="text-center text-[11.5px] font-bold leading-tight text-[#8a99b2]">
            Logo officiel
            <br />
            non disponible
          </span>
        )}
      </div>

      {/* details */}
      <div className="min-w-0 flex-1">
        <div className="truncate text-[19px] font-extrabold leading-tight text-ink">{e.name}</div>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px] font-bold">
          {e.date ? (
            <span className="flex items-center gap-1 text-brand">
              <CalendarDays size={14} /> {e.date}
            </span>
          ) : (
            <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-amber-800 ring-1 ring-amber-200">
              <CalendarDays size={13} /> Dates à confirmer
            </span>
          )}
          <span className="flex items-center gap-1 text-deep">
            <MapPin size={14} /> {e.place}
          </span>
        </div>
        <div className="mt-1 text-[14px] font-semibold leading-snug text-muted">{e.desc}</div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Slide                                                              */
/* ------------------------------------------------------------------ */

export default function SlideRoadmap() {
  return (
    <div className="flex h-full w-full flex-col px-14 pb-10 pt-7">
      {/* Top bar */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease }}
        className="flex h-[54px] items-center justify-between"
      >
        <div className="flex items-center gap-4">
          <CddLogo height={42} />
          <span className="h-9 w-px bg-[#0b3a80]/20" />
          <div className="leading-tight">
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-muted">Cercle d’Affaires</div>
            <div className="text-[19px] font-extrabold text-deep">CDD Tanger Victoire</div>
          </div>
        </div>
        <span className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-[14px] font-extrabold text-brand shadow-sm ring-1 ring-white">
          <Sparkles size={15} /> Feuille de route stratégique
        </span>
      </motion.div>

      {/* Title */}
      <div className="mt-3 flex items-end justify-between gap-8">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="text-[56px] font-extrabold leading-none tracking-tight text-ink"
          >
            Feuille de <span className="text-brand">route</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease }}
            className="mt-2 flex items-center gap-3"
          >
            <span className="flex items-center gap-2 rounded-xl bg-brand px-3 py-1 text-[18px] font-extrabold text-white">
              <CalendarDays size={18} /> Décembre 2026 – Janvier 2027
            </span>
            <span className="text-[18px] font-bold text-muted">Club des Dirigeants – Cercle d’Affaires Tanger Victoire</span>
          </motion.div>
        </div>
      </div>

      {/* Three columns */}
      <div className="mt-5 grid min-h-0 flex-1 grid-cols-3 gap-6">
        {/* 1 — Programme */}
        <div className="flex min-h-0 flex-col">
          <ColumnHead icon={<Mic2 size={20} />} title="Programme des interventions" hint="Interventions pressenties" delay={0.3} />
          <div className="flex min-h-0 flex-1 flex-col gap-2">
            {SPEAKERS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1, ease }}
                  whileHover={{ scale: 1.1, transition: { duration: 0.25, delay: 0, ease } }}
                  className="glass-strong relative flex flex-1 cursor-default items-center gap-3 rounded-[18px] px-4 py-2 transition-shadow hover:z-20 hover:shadow-[0_24px_50px_-18px_rgba(7,29,73,.55)] hover:ring-2 hover:ring-brand"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky text-brand">
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[16.5px] font-extrabold leading-tight text-ink">{s.topic}</div>
                    <div className="mt-0.5 text-[14.5px] font-semibold text-muted">{s.name}</div>
                  </div>
                </motion.div>
              );
            })}

            {/* Surprise guest */}
            <motion.div
              initial={{ opacity: 0, x: -16, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.85, ease }}
              whileHover={{ scale: 1.1, transition: { duration: 0.25, delay: 0, ease } }}
              className="blue-panel relative flex flex-[1.25] cursor-default items-center hover:z-20 hover:shadow-[0_24px_50px_-18px_rgba(7,29,73,.7)] gap-3 overflow-hidden rounded-[18px] px-4 py-2 text-white"
            >
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent"
                animate={{ left: ["-35%", "135%"] }}
                transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.6, ease: "easeInOut" }}
              />
              <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/40">
                <HelpCircle size={26} />
                <motion.span
                  className="absolute -right-1.5 -top-1.5 text-[#bfe0ff]"
                  animate={{ rotate: [0, 18, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                >
                  <Sparkles size={15} />
                </motion.span>
              </span>
              <div className="relative min-w-0">
                <div className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-[#bfe0ff]">Surprise</div>
                <div className="text-[19px] font-extrabold leading-tight">Invité surprise</div>
                <div className="text-[14px] font-semibold text-[#cfe6ff]">Thématique dévoilée prochainement.</div>
              </div>
            </motion.div>
          </div>
          <div className="mt-2 text-[13px] font-semibold italic text-muted">Programme prévisionnel – Dates à confirmer.</div>
        </div>

        {/* 2 — National */}
        <div className="flex min-h-0 flex-col">
          <ColumnHead
            icon={<MapPin size={20} />}
            badge={<MoroccoFlag className="h-[18px] w-[27px]" />}
            title="Événements nationaux"
            hint="Opportunités pour les membres"
            delay={0.45}
          />
          <div className="flex min-h-0 flex-1 flex-col gap-2.5">
            {NATIONAL.map((e, i) => (
              <EventCard key={e.name} e={e} i={i} base={0.55} />
            ))}
          </div>
        </div>

        {/* 3 — International */}
        <div className="flex min-h-0 flex-col">
          <ColumnHead icon={<Globe2 size={21} />} title="Événements internationaux" hint="Opportunités pour les membres" delay={0.6} />
          <div className="flex min-h-0 flex-1 flex-col gap-2.5">
            {INTERNATIONAL.map((e, i) => (
              <EventCard key={e.name} e={e} i={i} base={0.7} />
            ))}
          </div>
        </div>
      </div>

      {/* Objectives band */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.05, ease }}
        className="mt-5 grid grid-cols-4 overflow-hidden rounded-2xl bg-navy text-white"
      >
        {GOALS.map((g, i) => {
          const Icon = g.icon;
          return (
            <div key={g.t} className={`flex items-center justify-center gap-3 px-4 py-3.5 ${i > 0 ? "border-l border-white/10" : ""}`}>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-[#7cc0ff]">
                <Icon size={20} />
              </span>
              <span className="text-[17px] font-extrabold leading-tight">{g.t}</span>
            </div>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.3 }}
        className="mt-3 text-center text-[17px] font-bold tracking-wide text-deep"
      >
        Apprendre ensemble. <span className="text-brand">Créer des synergies.</span> Grandir ensemble.
      </motion.div>
    </div>
  );
}
