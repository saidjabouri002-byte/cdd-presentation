"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { MessagesSquare } from "lucide-react";
import AnimatedHeading from "@/components/ui/AnimatedHeading";
import { SlideHeader } from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";
import InteractiveChecklist from "@/components/demos/InteractiveChecklist";
import { useSlide } from "@/lib/store";
import { CddMark } from "@/components/ui/Logo";

export default function Slide20() {
  const { number } = useSlide();
  return (
    <div className="flex h-full w-full flex-col px-14 pb-12 pt-7">
      <SlideHeader />
      <div className="mt-4 flex min-h-0 flex-1 gap-8">
        {/* Left: action plan */}
        <div className="flex w-[820px] shrink-0 flex-col">
          <div className="mb-2 flex items-center gap-2">
            <span className="rounded-md bg-brand px-2 py-0.5 text-[13px] font-extrabold text-white">{String(number).padStart(2, "0")}</span>
            <span className="text-[15px] font-bold uppercase tracking-[0.14em] text-brand">Plan d’action</span>
          </div>
          <AnimatedHeading text={"Et maintenant, comment construire\n**votre propre système ?**"} className="text-[44px] leading-[1.08]" />
          <Step n={1} className="mt-5 min-h-0 flex-1">
            <InteractiveChecklist />
          </Step>
        </div>

        {/* Right: Q&A */}
        <Step n={2} className="min-w-0 flex-1">
          <div className="blue-panel relative flex h-full flex-col overflow-hidden rounded-[32px] p-8 text-white">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10" />
            <div className="absolute -bottom-20 right-24 h-56 w-56 rounded-full bg-[#3aa0ff]/30 blur-2xl" />
            <div className="relative flex items-center gap-2 text-[14px] font-extrabold uppercase tracking-[0.18em] text-[#bfe0ff]">
              <MessagesSquare size={18} /> Merci pour votre attention
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="relative mt-2 text-[64px] font-extrabold leading-[0.98] tracking-tight"
            >
              Questions
              <br />& Réponses
            </motion.h2>

            <motion.blockquote
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="relative mt-5 border-l-4 border-[#7cc0ff] pl-4 text-[20px] font-semibold italic leading-snug text-white/95"
            >
              « Ne cherchez pas simplement plus de clients. Construisez un système capable d’en attirer, d’en convertir et d’en fidéliser
              durablement. »
            </motion.blockquote>

            <div className="relative mt-auto flex items-end gap-5">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.7 }}
                className="relative h-[170px] w-[170px] shrink-0 overflow-hidden rounded-[24px] bg-gradient-to-br from-white to-[#cfe6ff] ring-4 ring-white/40"
              >
                <Image src="/images/said-jabouri.webp" alt="Said Jabouri" fill sizes="170px" className="object-cover object-top" />
              </motion.div>
              <div className="pb-1">
                <div className="text-[30px] font-extrabold leading-tight">Said Jabouri</div>
                <div className="text-[15px] font-bold text-[#bfe0ff]">Online Growth & Sales Funnel Strategist</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white px-3 py-1 text-[14px] font-extrabold text-deep">ClickNow Agency</span>
                  <span className="rounded-full bg-white px-3 py-1 text-[14px] font-extrabold text-deep">ClickNow Academy</span>
                </div>
              </div>
            </div>
            <div className="relative mt-5 flex items-center justify-between rounded-2xl bg-white px-4 py-2.5">
              <div className="flex items-center gap-2 text-[14px] font-extrabold text-deep">
                <CddMark size={26} /> Club des Dirigeants · CDD Tanger Victoire
              </div>
              <span className="text-[13px] font-bold text-muted">Hôtel El Minzah · 27.11.2026</span>
            </div>
          </div>
        </Step>
      </div>
    </div>
  );
}
