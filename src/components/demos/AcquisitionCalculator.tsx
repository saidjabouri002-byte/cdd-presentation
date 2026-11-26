"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Coins, RotateCcw, Target, TrendingUp, UserCheck, Users, Wallet } from "lucide-react";
import { Bar, BarChart, Cell, LabelList, XAxis, YAxis } from "recharts";
import AnimatedKPI, { CountUp } from "@/components/ui/AnimatedKPI";
import { formatNumber } from "@/lib/leads";

export const DEFAULT_SIM = { visitors: 1000, conv: 10, qual: 50, close: 20, value: 5000, budget: 3000 };
type Sim = typeof DEFAULT_SIM;

const SLIDERS: { k: keyof Sim; label: string; min: number; max: number; step: number; unit: string }[] = [
  { k: "visitors", label: "Nombre de visiteurs", min: 100, max: 10000, step: 100, unit: "" },
  { k: "conv", label: "Conversion landing page → lead", min: 1, max: 30, step: 1, unit: " %" },
  { k: "qual", label: "Taux de qualification", min: 10, max: 100, step: 5, unit: " %" },
  { k: "close", label: "Transformation commerciale", min: 5, max: 60, step: 1, unit: " %" },
  { k: "value", label: "Valeur moyenne d’un client", min: 1000, max: 50000, step: 500, unit: " DH" },
  { k: "budget", label: "Budget publicitaire", min: 0, max: 30000, step: 500, unit: " DH" },
];

export const compute = (s: Sim) => {
  const leads = (s.visitors * s.conv) / 100;
  const qualified = (leads * s.qual) / 100;
  const clients = (qualified * s.close) / 100;
  const revenue = clients * s.value;
  const cac = clients > 0 ? s.budget / clients : 0;
  const cpl = leads > 0 ? s.budget / leads : 0;
  return { leads, qualified, clients, revenue, cac, cpl };
};

const fmt1 = (n: number) => (Math.abs(n - Math.round(n)) < 0.05 ? formatNumber(n) : n.toFixed(1).replace(".", ","));

export default function AcquisitionCalculator() {
  const [s, setS] = useState<Sim>(DEFAULT_SIM);
  const r = compute(s);

  const stages = [
    { label: "Visiteurs", v: s.visitors, color: "#9fd0ff" },
    { label: "Leads", v: r.leads, color: "#3a9bff" },
    { label: "Prospects qualifiés", v: r.qualified, color: "#0078e8" },
    { label: "Nouveaux clients", v: r.clients, color: "#16a34a" },
  ];
  const max = Math.max(1, s.visitors);
  const rates = [
    { n: "Landing", v: s.conv },
    { n: "Qualif.", v: s.qual },
    { n: "Vente", v: s.close },
  ];

  return (
    <div className="flex h-full gap-5" data-no-nav data-no-nav-keys>
      {/* Sliders */}
      <div className="glass-strong flex w-[390px] shrink-0 flex-col rounded-[24px] p-4">
        <div className="flex items-center justify-between">
          <div className="text-[15px] font-extrabold uppercase tracking-[0.12em] text-brand">Hypothèses</div>
          <button
            onClick={() => setS(DEFAULT_SIM)}
            className="flex items-center gap-1.5 rounded-full bg-sky px-3 py-1.5 text-[13px] font-extrabold text-brand hover:bg-[#cfe6ff]"
          >
            <RotateCcw size={13} /> Réinitialiser la simulation
          </button>
        </div>
        <div className="mt-2 flex flex-1 flex-col justify-between">
          {SLIDERS.map((sl) => {
            const fill = ((s[sl.k] - sl.min) / (sl.max - sl.min)) * 100;
            return (
              <label key={sl.k} className="block">
                <div className="flex items-center justify-between text-[14px] font-bold text-ink">
                  {sl.label}
                  <span className="rounded-md bg-sky px-1.5 py-0.5 text-[14px] font-extrabold tabular-nums text-brand">
                    {formatNumber(s[sl.k])}
                    {sl.unit}
                  </span>
                </div>
                <input
                  type="range"
                  className="range mt-2"
                  min={sl.min}
                  max={sl.max}
                  step={sl.step}
                  value={s[sl.k]}
                  onChange={(e) => setS((p) => ({ ...p, [sl.k]: Number(e.target.value) }))}
                  style={{ ["--fill" as string]: `${fill}%` }}
                  aria-label={sl.label}
                />
              </label>
            );
          })}
        </div>
      </div>

      {/* Funnel */}
      <div className="glass flex w-[470px] shrink-0 flex-col rounded-[24px] p-4">
        <div className="text-[15px] font-extrabold uppercase tracking-[0.12em] text-brand">Votre tunnel</div>
        <div className="mt-3 flex flex-1 flex-col justify-around">
          {stages.map((st, i) => {
            const pct = Math.max(st.v / max, 0.035);
            const w = 0.25 + 0.75 * Math.sqrt(pct);
            return (
              <div key={st.label} className="flex flex-col items-center">
                <motion.div
                  className="flex h-[64px] items-center justify-center rounded-2xl text-white shadow-[0_10px_24px_-12px_rgba(7,59,145,.7)]"
                  animate={{ width: `${w * 100}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  style={{ background: st.color }}
                >
                  <span className={`text-[26px] font-extrabold tabular-nums ${i === 0 ? "text-deep" : ""}`}>
                    <CountUp value={Math.round(st.v * 10) / 10} duration={0.5} decimals={st.v % 1 && st.v < 100 ? 1 : 0} />
                  </span>
                </motion.div>
                <div className="mt-1 text-[13.5px] font-bold text-muted">
                  {st.label}
                  {i > 0 && <span className="ml-1 text-brand">({[s.conv, s.qual, s.close][i - 1]} %)</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* KPIs */}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="grid grid-cols-2 gap-3">
          <AnimatedKPI label="Leads" value={r.leads} icon={<Users size={15} />} />
          <AnimatedKPI label="Prospects qualifiés" value={r.qualified} icon={<UserCheck size={15} />} />
          <AnimatedKPI label="Clients estimés" value={r.clients} icon={<Target size={15} />} tone="green" />
          <AnimatedKPI label="CA potentiel" value={r.revenue} suffix=" DH" icon={<TrendingUp size={15} />} tone="green" />
          <AnimatedKPI label="Coût par lead" value={r.cpl} suffix=" DH" icon={<Coins size={15} />} hint="Budget pub ÷ leads" />
          <AnimatedKPI label="Coût d’acquisition client" value={r.cac} suffix=" DH" icon={<Wallet size={15} />} hint="Budget pub ÷ clients" />
        </div>
        <div className="glass-strong flex flex-1 items-center gap-3 rounded-2xl px-4 py-2">
          <div className="w-[120px] text-[13px] font-extrabold uppercase leading-tight tracking-wide text-muted">Taux de conversion</div>
          <BarChart width={420} height={120} data={rates} layout="vertical" margin={{ top: 4, right: 44, left: 4, bottom: 4 }}>
            <XAxis type="number" domain={[0, 100]} hide />
            <YAxis type="category" dataKey="n" width={60} tick={{ fontSize: 13, fontWeight: 700, fill: "#172033" }} axisLine={false} tickLine={false} />
            <Bar dataKey="v" radius={[0, 8, 8, 0]} barSize={22} animationDuration={600} background={{ fill: "#eaf2fb", radius: 8 }}>
              {rates.map((_, i) => (
                <Cell key={i} fill={["#3a9bff", "#0078e8", "#16a34a"][i]} />
              ))}
              <LabelList dataKey="v" position="right" formatter={(v: unknown) => `${v} %`} style={{ fontSize: 13, fontWeight: 800, fill: "#172033" }} />
            </Bar>
          </BarChart>
        </div>
        <div className="text-[12px] font-semibold leading-snug text-muted">
          Estimations fictives à but pédagogique — hors autres coûts d’acquisition et charges opérationnelles. Clients estimés : {fmt1(r.clients)}.
        </div>
      </div>
    </div>
  );
}

