"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { BookOpen, Gift, Lock, ScanLine, Smartphone, UsersRound } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import SlideShell from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";

export const SKOOL_URL = "https://www.skool.com/clicknow-academy-5480/classroom";

const STEPS = [
  { icon: ScanLine, t: "Scannez le QR code", d: "avec l’appareil photo de votre téléphone" },
  { icon: UsersRound, t: "Rejoignez la communauté", d: "ClickNow Academy sur Skool" },
  { icon: BookOpen, t: "Téléchargez les ebooks", d: "dans l’onglet Classroom" },
];

export default function SlideEbooks() {
  const reduce = useReducedMotion();
  return (
    <SlideShell
      kicker="Ressources gratuites"
      title={"Continuez après la masterclass :\n**vos ebooks offerts** vous attendent."}
    >
      <div className="flex h-full items-center gap-8">
        {/* Steps */}
        <Step n={1} className="w-[300px] shrink-0">
          <div className="flex flex-col gap-4">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.t}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.15 }}
                  className="glass-strong flex items-start gap-3 rounded-[22px] p-4"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand text-white shadow-[0_8px_18px_-8px_rgba(0,120,232,.9)]">
                    <Icon size={22} />
                  </span>
                  <div>
                    <div className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-brand">Étape {i + 1}</div>
                    <div className="text-[18px] font-extrabold leading-tight text-ink">{s.t}</div>
                    <div className="mt-0.5 text-[14px] font-semibold text-muted">{s.d}</div>
                  </div>
                </motion.div>
              );
            })}
            <div className="flex items-center gap-2 rounded-2xl bg-green-50 px-4 py-3 text-[15px] font-bold text-[#14532d] ring-1 ring-green-200">
              <Gift size={18} className="shrink-0 text-good" /> 100 % gratuit pour les participants
            </div>
          </div>
        </Step>

        {/* Centered screenshot */}
        <Step n={1} delay={0.15} className="relative min-w-0 flex-1">
          <div className="absolute -inset-6 rounded-[48px] bg-[radial-gradient(closest-side,rgba(0,120,232,.28),transparent)] blur-2xl" />
          <motion.div
            initial={{ opacity: 0, y: 30, rotateX: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            style={{ transformPerspective: 1400 }}
            className="relative"
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
              className="overflow-hidden rounded-[22px] bg-white shadow-[0_40px_90px_-30px_rgba(7,29,73,.55)] ring-1 ring-white"
            >
              <div className="flex items-center gap-2 border-b border-[#eef2f7] bg-[#f7f9fc] px-4 py-2.5">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <div className="ml-3 flex flex-1 items-center gap-1.5 rounded-lg bg-white px-3 py-1 text-[12.5px] font-semibold text-[#5b6b86] ring-1 ring-[#e6ecf3]">
                  <Lock size={12} className="text-good" /> skool.com/clicknow-academy-5480/classroom
                </div>
              </div>
              <div className="relative aspect-[2000/1342] w-full">
                <Image
                  src="/images/skool-ebooks.webp"
                  alt="Classroom ClickNow Academy sur Skool : ebooks gratuits"
                  fill
                  sizes="760px"
                  className="object-cover object-top"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ scale: 0, rotate: -12 }}
              animate={{ scale: 1, rotate: -8 }}
              transition={{ delay: 1.1, type: "spring", stiffness: 200, damping: 12 }}
              className="absolute -left-5 -top-5 rounded-2xl bg-good px-4 py-2 text-[18px] font-extrabold text-white shadow-[0_12px_28px_-10px_rgba(22,163,74,.9)]"
            >
              Ebooks gratuits
            </motion.div>
          </motion.div>
        </Step>

        {/* QR code */}
        <Step n={2} className="w-[320px] shrink-0">
          <div className="blue-panel relative overflow-hidden rounded-[30px] p-6 text-center text-white">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10" />
            <div className="relative flex items-center justify-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.18em] text-[#bfe0ff]">
              <Smartphone size={16} /> Scannez-moi
            </div>
            <div className="relative mx-auto mt-4 w-fit rounded-[22px] bg-white p-4 shadow-xl">
              <QRCodeSVG value={SKOOL_URL} size={220} level="M" fgColor="#071d49" bgColor="#ffffff" marginSize={0} />
              {!reduce && (
                <motion.div
                  className="pointer-events-none absolute left-3 right-3 h-[3px] rounded-full bg-[#22c55e] shadow-[0_0_12px_#22c55e]"
                  animate={{ top: ["12px", "232px", "12px"] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </div>
            <div className="relative mt-4 text-[22px] font-extrabold leading-tight">Accès direct aux ebooks</div>
            <div className="relative mt-1 text-[14px] font-semibold text-[#cfe6ff]">skool.com/clicknow-academy-5480</div>
          </div>
        </Step>
      </div>
    </SlideShell>
  );
}
