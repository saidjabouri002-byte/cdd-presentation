"use client";

import { motion } from "motion/react";
import { Check, X } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import SlideShell, { Disclaimer } from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";

const MONTHS = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];
const irregular = [3, 9, 2, 7, 1, 10, 4, 2, 8, 3, 6, 2].map((v, i) => ({ m: MONTHS[i], v }));
const structured = [3, 4, 4.6, 5.4, 6, 6.4, 7.2, 7.8, 8.4, 9.1, 9.6, 10.4].map((v, i) => ({ m: MONTHS[i], v }));

const ROADMAP = ["Client idéal", "Offre", "Landing page", "Attention", "Tunnel de vente", "Leads", "CRM", "Ventes"];

function MiniChart({ data, color, id }: { data: { m: string; v: number }[]; color: string; id: string }) {
  return (
    <AreaChart width={650} height={200} data={data} margin={{ top: 10, right: 12, left: -26, bottom: 0 }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.35} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <CartesianGrid stroke="#0078e8" strokeOpacity={0.08} vertical={false} />
      <XAxis dataKey="m" tick={{ fontSize: 13, fill: "#5b6b86", fontWeight: 600 }} axisLine={false} tickLine={false} />
      <YAxis tick={false} axisLine={false} tickLine={false} domain={[0, 11]} />
      <Area
        type="monotone"
        dataKey="v"
        stroke={color}
        strokeWidth={4}
        fill={`url(#${id})`}
        animationDuration={1800}
        animationBegin={400}
        dot={false}
      />
    </AreaChart>
  );
}

function Panel({
  tone,
  title,
  caption,
  items,
  data,
  n,
}: {
  tone: "bad" | "good";
  title: string;
  caption: string;
  items: string[];
  data: { m: string; v: number }[];
  n: number;
}) {
  const good = tone === "good";
  return (
    <Step n={n} className="flex-1" delay={n * 0.15}>
      <div className={`${good ? "glass-strong ring-2 ring-[#0078e8]/25" : "glass"} relative h-full rounded-3xl p-5`}>
        <div className="flex items-center justify-between">
          <div>
            <div className={`text-[13px] font-extrabold uppercase tracking-[0.16em] ${good ? "text-good" : "text-bad"}`}>
              {good ? "Après" : "Avant"}
            </div>
            <div className="text-[25px] font-extrabold text-ink">{title}</div>
          </div>
          <span className={`chip ${good ? "bg-green-50 text-good" : "bg-red-50 text-bad"}`}>{caption}</span>
        </div>
        <div className="-mx-1 mt-1">
          <MiniChart data={data} color={good ? "#0078e8" : "#dc2626"} id={`g-${tone}`} />
        </div>
        <div className="mt-1 grid grid-cols-2 gap-x-4 gap-y-2">
          {items.map((it) => (
            <div key={it} className="flex items-center gap-2 text-[16px] font-semibold text-ink">
              <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${good ? "bg-good" : "bg-bad"} text-white`}>
                {good ? <Check size={14} strokeWidth={3} /> : <X size={14} strokeWidth={3} />}
              </span>
              {it}
            </div>
          ))}
        </div>
      </div>
    </Step>
  );
}

export default function Slide03() {
  return (
    <SlideShell
      number={3}
      kicker="Passer du hasard à un système"
      title={"L’acquisition client ne doit plus **dépendre du hasard**."}
    >
      <div className="flex h-full flex-col">
        <div className="flex gap-6">
          <Panel
            n={1}
            tone="bad"
            title="Acquisition traditionnelle"
            caption="Pics & creux"
            data={irregular}
            items={["Recommandations occasionnelles", "Actions marketing dispersées", "Revenus irréguliers", "Aucune visibilité sur les résultats"]}
          />
          <Panel
            n={2}
            tone="good"
            title="Acquisition structurée"
            caption="Progression maîtrisée"
            data={structured}
            items={["Flux de prospects régulier", "Processus commercial défini", "Résultats mesurables", "Capacité à optimiser"]}
          />
        </div>
        <div className="mt-2 flex justify-end">
          <Disclaimer>Scénarios illustratifs — pas des données réelles d’entreprise</Disclaimer>
        </div>

        {/* Roadmap */}
        <Step n={3} className="mt-auto">
          <div className="glass relative rounded-3xl px-6 pb-5 pt-4">
            <div className="mb-3 text-[14px] font-extrabold uppercase tracking-[0.16em] text-brand">
              La feuille de route d’un système d’acquisition
            </div>
            <div className="relative">
              <svg className="absolute left-0 right-0 top-[22px] h-2 w-full" preserveAspectRatio="none" viewBox="0 0 100 2">
                <line x1="3" y1="1" x2="97" y2="1" stroke="#0078e8" strokeOpacity=".15" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                <motion.line
                  x1="3"
                  y1="1"
                  x2="97"
                  y2="1"
                  stroke="#0078e8"
                  strokeWidth="3"
                  vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.2, delay: 0.6, ease: "easeInOut" }}
                />
              </svg>
              <div className="relative grid grid-cols-8">
                {ROADMAP.map((r, i) => (
                  <motion.div
                    key={r}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + i * 0.26 }}
                    className="flex flex-col items-center text-center"
                  >
                    <div
                      className={`grid h-11 w-11 place-items-center rounded-full text-[16px] font-extrabold ${
                        i === ROADMAP.length - 1 ? "bg-good text-white" : "bg-brand text-white"
                      } shadow-[0_8px_18px_-8px_rgba(0,120,232,.9)] ring-4 ring-white`}
                    >
                      {i + 1}
                    </div>
                    <div className="mt-2 text-[16px] font-extrabold text-ink">{r}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Step>
      </div>
    </SlideShell>
  );
}
