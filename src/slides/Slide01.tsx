"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import AnimatedHeading from "@/components/ui/AnimatedHeading";
import { ClickNowLogo, CddLogo, CddMark } from "@/components/ui/Logo";

const CLIENTS = [
  { label: "Cabinet comptable", y: 40, delay: 0.6 },
  { label: "Cabinet dentaire", y: 120, delay: 1.5 },
  { label: "Transitaire", y: 210, delay: 2.3 },
  { label: "Architecte", y: 75, delay: 3.1 },
  { label: "Cabinet de conseil", y: 170, delay: 3.9 },
  { label: "Services B2B", y: 250, delay: 4.7 },
];

function MagnetScene() {
  // magnet poles are at roughly (285, 150) inside a 720×402 box
  return (
    <div className="relative h-[402px] w-[720px]">
      <motion.div
        initial={{ opacity: 0, x: 40, scale: 0.96 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="absolute inset-0"
        style={{
          mixBlendMode: "multiply",
          maskImage: "radial-gradient(120% 110% at 45% 45%, #000 62%, transparent 92%)",
          WebkitMaskImage: "radial-gradient(120% 110% at 45% 45%, #000 62%, transparent 92%)",
        }}
      >
        <Image
          src="/images/magnet-scene.jpg"
          alt="Un aimant attire des clients qualifiés"
          fill
          priority
          sizes="720px"
          className="object-cover"
        />
      </motion.div>

      {/* energy field */}
      <svg className="pointer-events-none absolute inset-0" viewBox="0 0 720 402">
        <defs>
          <radialGradient id="mg-glow">
            <stop offset="0" stopColor="#3aa0ff" stopOpacity=".55" />
            <stop offset="1" stopColor="#3aa0ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <motion.circle
          cx={300}
          cy={160}
          r={90}
          fill="url(#mg-glow)"
          animate={{ r: [70, 110, 70], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={300}
            cy={160}
            fill="none"
            stroke="#0078e8"
            strokeWidth={1.5}
            initial={{ r: 30, opacity: 0.7 }}
            animate={{ r: 200, opacity: 0 }}
            transition={{ duration: 3, repeat: Infinity, delay: i, ease: "easeOut" }}
          />
        ))}
      </svg>

      {/* qualified clients attracted by the magnet */}
      {CLIENTS.map((c) => (
        <motion.div
          key={c.label}
          className="absolute left-0 top-0 flex items-center gap-2 whitespace-nowrap rounded-full bg-white/90 px-3 py-1.5 text-[14px] font-bold text-deep shadow-[0_10px_24px_-10px_rgba(0,120,232,.6)] ring-1 ring-[#0078e8]/20"
          initial={{ x: 720, y: c.y, opacity: 0, scale: 0.8 }}
          animate={{ x: [720, 560, 330], y: [c.y, c.y + (150 - c.y) * 0.45, 140], opacity: [0, 1, 0], scale: [0.85, 1, 0.6] }}
          transition={{ duration: 3.4, delay: c.delay, repeat: Infinity, repeatDelay: 2.4, ease: "easeIn", times: [0, 0.45, 1] }}
        >
          <span className="h-2 w-2 rounded-full bg-good" />
          {c.label}
        </motion.div>
      ))}
    </div>
  );
}

export default function Slide01() {
  return (
    <div className="relative h-full w-full">
      <div className="dot-grid absolute right-0 top-0 h-[520px] w-[760px] opacity-60 [mask-image:radial-gradient(closest-side,#000,transparent)]" />
      <div className="absolute -left-40 top-[380px] h-[520px] w-[520px] rounded-full bg-[#0078e8]/10 blur-3xl" />

      <div className="relative flex h-full">
        {/* Left column */}
        <div className="flex w-[860px] flex-col justify-between py-14 pl-16 pr-4">
          <div>
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-7"
            >
              <CddLogo height={58} />
              <span className="h-14 w-px bg-[#0b3a80]/20" />
              <ClickNowLogo height={58} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-white/80 py-1.5 pl-2 pr-4 text-[16px] font-bold text-deep shadow-sm ring-1 ring-white"
            >
              <CddMark size={24} />
              Cercle d’Affaires · <span className="text-brand">CDD Tanger Victoire</span>
            </motion.div>

            <div className="mt-8 text-[17px] font-extrabold uppercase tracking-[0.22em] text-brand">Masterclass</div>
            <AnimatedHeading
              as="h1"
              text={"Comment construire\n**un système d’acquisition**\n**client durable** pour\nvotre entreprise ?"}
              className="mt-2 text-[62px] leading-[1.04]"
              delay={0.3}
            />
            <svg width="360" height="20" viewBox="0 0 360 20" className="mt-3">
              <motion.path
                d="M2 12 C 60 2, 110 20, 170 10 S 280 2, 358 12"
                fill="none"
                stroke="#0078e8"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 1.2, duration: 1.1, ease: "easeInOut" }}
              />
            </svg>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="mt-3 max-w-[700px] text-[24px] font-medium leading-snug text-muted"
            >
              Attirez plus de clients, développez vos ventes et accélérez votre croissance.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="flex flex-wrap gap-3"
          >
            {[
              { icon: <CalendarDays size={20} />, a: "27 novembre 2026", b: "Début à 8h30" },
              { icon: <MapPin size={20} />, a: "Hôtel El Minzah", b: "Tanger" },
              { icon: <Clock size={20} />, a: "2 heures", b: "Masterclass pratique" },
            ].map((x) => (
              <div key={x.a} className="glass flex items-center gap-3 rounded-2xl py-3 pl-3 pr-5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-white shadow-[0_8px_18px_-8px_rgba(0,120,232,.9)]">
                  {x.icon}
                </span>
                <div>
                  <div className="text-[17px] font-extrabold leading-tight text-ink">{x.a}</div>
                  <div className="text-[14px] font-semibold text-muted">{x.b}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column */}
        <div className="relative flex-1">
          <div className="absolute right-6 top-[70px]">
            <MagnetScene />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="glass-strong absolute bottom-14 right-14 flex w-[600px] items-center gap-6 rounded-[28px] p-5"
          >
            <div className="relative h-[170px] w-[170px] shrink-0 overflow-hidden rounded-[22px] bg-gradient-to-br from-[#dceeff] to-[#9fd0ff]">
              <Image
                src="/images/said-jabouri.webp"
                alt="Said Jabouri"
                fill
                priority
                sizes="170px"
                className="object-cover object-top mix-blend-multiply"
              />
            </div>
            <div>
              <div className="text-[14px] font-extrabold uppercase tracking-[0.18em] text-brand">Animé par</div>
              <div className="text-[40px] font-extrabold leading-tight tracking-tight text-navy">Said Jabouri</div>
              <div className="mt-1 text-[16px] font-bold text-deep">Online Growth & Sales Funnel Strategist</div>
              <div className="mt-1 text-[15px] font-medium text-muted">
                Fondateur de <b className="text-ink">ClickNow Academy</b> et <b className="text-ink">ClickNow Agency</b>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
