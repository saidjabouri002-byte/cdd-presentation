"use client";

import { motion } from "motion/react";
import { BellRing, CalendarCheck, FileText, MessageCircle, Phone, Snowflake, Sparkles } from "lucide-react";
import Step from "@/components/ui/Step";

const SEQ = [
  { day: "Jour 0", t: "Prise de contact", d: "Comprendre le besoin.", icon: MessageCircle, chan: "WhatsApp" },
  { day: "Jour 1", t: "Qualification", d: "Proposer un rendez-vous.", icon: Phone, chan: "Appel" },
  { day: "Jour 3", t: "Information utile", d: "Partager une preuve ou un conseil.", icon: FileText, chan: "Email / WhatsApp" },
  { day: "Jour 7", t: "Suivi personnalisé", d: "Répondre aux questions.", icon: BellRing, chan: "Rappel" },
  { day: "Jour 14", t: "Dernière relance", d: "…ou suivi à plus long terme.", icon: CalendarCheck, chan: "Appel / RDV" },
];

export default function FollowUpTimeline() {
  return (
    <div className="relative">
      <svg className="absolute left-0 right-0 top-[42px] h-[8px] w-full" viewBox="0 0 1000 8" preserveAspectRatio="none">
        <line x1="10" y1="4" x2="990" y2="4" stroke="#0078e8" strokeOpacity=".15" strokeWidth="8" strokeLinecap="round" />
        <motion.line
          x1="10"
          y1="4"
          x2="990"
          y2="4"
          stroke="#0078e8"
          strokeWidth="8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.4, delay: 0.3, ease: "easeInOut" }}
        />
      </svg>
      <div className="relative grid grid-cols-5 gap-3">
        {SEQ.map((s, i) => {
          const Icon = s.icon;
          return (
            <Step key={s.day} n={1 + Math.floor(i / 2)} delay={0.3 + i * 0.35}>
              <div className="flex flex-col items-center">
                <div className="mb-1 text-[15px] font-extrabold text-brand">{s.day}</div>
                <div className="grid h-[52px] w-[52px] place-items-center rounded-full bg-brand text-white shadow-[0_10px_24px_-8px_rgba(0,120,232,.9)] ring-[6px] ring-white">
                  <Icon size={22} />
                </div>
                <div className="glass-strong mt-3 w-full rounded-2xl p-3 text-center">
                  <div className="text-[17px] font-extrabold text-ink">{s.t}</div>
                  <div className="text-[14px] font-semibold text-muted">{s.d}</div>
                  <div className="mt-1.5 inline-block rounded-full bg-sky px-2 py-0.5 text-[11.5px] font-extrabold text-deep">{s.chan}</div>
                </div>
              </div>
            </Step>
          );
        })}
      </div>
    </div>
  );
}

type Ev = { at: number; t: string; tone: "neutral" | "bad" | "good" };

const LEAD_A: Ev[] = [
  { at: 0, t: "Demande reçue", tone: "neutral" },
  { at: 4, t: "Réponse tardive", tone: "bad" },
  { at: 9, t: "Pas de relance", tone: "bad" },
];
const LEAD_B: Ev[] = [
  { at: 0, t: "Réponse en 1 h", tone: "good" },
  { at: 1, t: "RDV proposé", tone: "good" },
  { at: 3, t: "Cas client partagé", tone: "good" },
  { at: 7, t: "Proposition", tone: "good" },
];

function Lane({ name, sub, events, outcome, good, delay }: { name: string; sub: string; events: Ev[]; outcome: string; good: boolean; delay: number }) {
  return (
    <div className={`rounded-2xl p-3.5 ${good ? "bg-white ring-2 ring-green-200" : "bg-white/70 ring-1 ring-[#e3eaf3]"}`}>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[16px] font-extrabold text-ink">{name}</span>
          <span className="ml-2 text-[13.5px] font-semibold text-muted">{sub}</span>
        </div>
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: delay + 2 }}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[13.5px] font-extrabold ${good ? "bg-good text-white" : "bg-[#e8eef5] text-[#5b6b86]"}`}
        >
          {good ? <Sparkles size={14} /> : <Snowflake size={14} />} {outcome}
        </motion.span>
      </div>
      <div className="relative mt-3 h-[52px]">
        <div className="absolute left-0 right-0 top-[14px] h-[3px] rounded-full bg-[#e3eaf3]" />
        <motion.div
          className={`absolute left-0 top-[14px] h-[3px] rounded-full ${good ? "bg-good" : "bg-[#b6c2d2]"}`}
          initial={{ width: 0 }}
          animate={{ width: good ? "72%" : "100%" }}
          transition={{ duration: 2, delay }}
        />
        {events.map((e, i) => (
          <motion.div
            key={e.t}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.2 + i * 0.35 }}
            className="absolute flex -translate-x-1/2 flex-col items-center"
            style={{ left: `${10 + (i / (events.length - 1)) * 78}%` }}
          >
            <span className={`h-[30px] w-[30px] rounded-full ring-4 ring-white ${e.tone === "good" ? "bg-good" : e.tone === "bad" ? "bg-bad" : "bg-[#9aa8bc]"}`} />
            <span className="mt-0.5 whitespace-nowrap text-[12px] font-bold text-ink">
              J{e.at} · {e.t}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function LeadComparison() {
  return (
    <div className="flex flex-col gap-3">
      <Lane name="Lead A" sub="sans suivi structuré" events={LEAD_A} outcome="Opportunité refroidie" good={false} delay={0.4} />
      <Lane name="Lead B" sub="avec suivi organisé" events={LEAD_B} outcome="Décision facilitée" good delay={0.8} />
    </div>
  );
}
