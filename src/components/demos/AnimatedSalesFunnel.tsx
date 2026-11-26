"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Megaphone, Newspaper, Users } from "lucide-react";

export const FUNNEL_STAGES = [
  { t: "Attention", d: "Le prospect vous découvre" },
  { t: "Intérêt", d: "Il veut en savoir plus" },
  { t: "Confiance", d: "Il est rassuré par vos preuves" },
  { t: "Collecte du lead", d: "Il laisse ses coordonnées" },
  { t: "Qualification", d: "Besoin, budget, timing vérifiés" },
  { t: "Conversion", d: "Il devient client" },
];

const W = 760;
const TOP = 96;
const BAND = 66;
const GAP = 5;
const CX = W / 2;
const BOTTOM_Y = TOP + FUNNEL_STAGES.length * (BAND + GAP) - GAP;
const widthAt = (y: number) => 700 - ((y - TOP) / (BOTTOM_Y - TOP)) * 500;

const SOURCES = [
  { x: 150, label: "Contenu organique", icon: Newspaper },
  { x: 380, label: "Publicité", icon: Megaphone },
  { x: 610, label: "Recommandations", icon: Users },
];

type P = { id: number; src: number; exit: number; side: 1 | -1; j: number };

export default function AnimatedSalesFunnel({ active = true }: { active?: boolean }) {
  const reduce = useReducedMotion();
  const [parts, setParts] = useState<P[]>([]);
  const [stats, setStats] = useState({ in: 0, won: 0 });
  const idRef = useRef(0);

  useEffect(() => {
    if (reduce || !active) return;
    const t = setInterval(() => {
      let exit = 0;
      while (exit < FUNNEL_STAGES.length && Math.random() < 0.72) exit++;
      const p: P = {
        id: idRef.current++,
        src: Math.floor(Math.random() * 3),
        exit, // 6 = became client
        side: Math.random() < 0.5 ? -1 : 1,
        j: Math.random() * 2 - 1,
      };
      setParts((ps) => [...ps.slice(-40), p]);
      setStats((s) => ({ in: s.in + 1, won: s.won + (exit >= FUNNEL_STAGES.length ? 1 : 0) }));
    }, 380);
    return () => clearInterval(t);
  }, [reduce, active]);

  const remove = (id: number) => setParts((ps) => ps.filter((p) => p.id !== id));

  return (
    <div className="relative" style={{ width: W, height: BOTTOM_Y + 70 }}>
      {/* sources */}
      {SOURCES.map((s, i) => {
        const Icon = s.icon;
        return (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="absolute flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-3.5 py-2 text-[15px] font-extrabold text-deep shadow-md ring-1 ring-[#e3eaf3]"
            style={{ left: s.x, top: 6 }}
          >
            <Icon size={16} className="text-brand" /> {s.label}
          </motion.div>
        );
      })}

      <svg className="absolute inset-0" width={W} height={BOTTOM_Y + 70}>
        <defs>
          <linearGradient id="fun" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bfe0ff" />
            <stop offset=".55" stopColor="#3a9bff" />
            <stop offset="1" stopColor="#073b91" />
          </linearGradient>
        </defs>
        {FUNNEL_STAGES.map((s, k) => {
          const y1 = TOP + k * (BAND + GAP);
          const y2 = y1 + BAND;
          const w1 = widthAt(y1) / 2;
          const w2 = widthAt(y2) / 2;
          return (
            <motion.g
              key={s.t}
              initial={{ opacity: 0, scaleX: 0.7 }}
              animate={{ opacity: 1, scaleX: 1 }}
              style={{ transformOrigin: `${CX}px ${y1}px` }}
              transition={{ delay: 0.3 + k * 0.12, duration: 0.5 }}
            >
              <path
                d={`M ${CX - w1} ${y1} L ${CX + w1} ${y1} L ${CX + w2} ${y2} L ${CX - w2} ${y2} Z`}
                fill="url(#fun)"
                opacity={0.22 + k * 0.13}
                stroke="#fff"
                strokeWidth="2"
              />
              <text x={CX} y={y1 + 30} textAnchor="middle" fontSize="20" fontWeight="800" fill={k > 2 ? "#fff" : "#073b91"}>
                {k + 1}. {s.t}
              </text>
              <text x={CX} y={y1 + 51} textAnchor="middle" fontSize="13.5" fontWeight="600" fill={k > 2 ? "#dceeff" : "#3d5480"}>
                {s.d}
              </text>
            </motion.g>
          );
        })}

        {parts.map((p) => {
          const sx = SOURCES[p.src].x;
          const xs: number[] = [sx, CX + p.j * (widthAt(TOP) / 2 - 50)];
          const ys: number[] = [40, TOP + 8];
          const stagesPassed = Math.min(p.exit, FUNNEL_STAGES.length - 1);
          for (let k = 0; k <= stagesPassed; k++) {
            const y = TOP + k * (BAND + GAP) + BAND / 2;
            xs.push(CX + p.j * (widthAt(y) / 2 - 40) * 0.8);
            ys.push(y + (k % 2 ? 6 : -6));
          }
          const won = p.exit >= FUNNEL_STAGES.length;
          if (won) {
            xs.push(CX + p.j * 30, CX + p.j * 120);
            ys.push(BOTTOM_Y + 22, BOTTOM_Y + 52);
          } else {
            const y = ys[ys.length - 1];
            xs.push(CX + p.side * (widthAt(y) / 2 + 70));
            ys.push(y + 30);
          }
          const n = xs.length;
          return (
            <motion.circle
              key={p.id}
              r={won ? 8 : 6}
              initial={{ cx: xs[0], cy: ys[0], opacity: 0 }}
              animate={{
                cx: xs,
                cy: ys,
                opacity: xs.map((_, i) => (i === 0 ? 0 : won ? 1 : i === n - 1 ? 0 : 1)),
                fill: xs.map((_, i) => (i < n - 1 ? "#ff7a1a" : won ? "#16a34a" : "#9aa8bc")),
              }}
              transition={{ duration: 0.55 * n, ease: "linear" }}
              onAnimationComplete={() => remove(p.id)}
            />
          );
        })}
      </svg>

      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-3 text-[15px] font-bold">
        <span className="rounded-full bg-white px-3 py-1 text-muted shadow-sm">
          <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-[#ff7a1a]" /> Visiteurs entrés : <b className="tabular-nums text-ink">{stats.in}</b>
        </span>
        <span className="rounded-full bg-white px-3 py-1 text-muted shadow-sm">
          <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-[#9aa8bc]" /> Sortis du tunnel
        </span>
        <span className="rounded-full bg-green-50 px-3 py-1 text-good shadow-sm">
          <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-good" /> Clients : <b className="tabular-nums">{stats.won}</b>
        </span>
      </div>
    </div>
  );
}
