"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import {
  Cog,
  Database,
  Filter,
  Gift,
  Handshake,
  Megaphone,
  Package,
  PanelTop,
  Repeat,
  UserRound,
  UserPlus,
} from "lucide-react";

const NODES = [
  { t: "Client idéal", icon: UserRound },
  { t: "Offre attractive", icon: Gift },
  { t: "Packaging", icon: Package },
  { t: "Landing page", icon: PanelTop },
  { t: "Attention", icon: Megaphone },
  { t: "Tunnel", icon: Filter },
  { t: "Leads", icon: UserPlus },
  { t: "CRM", icon: Database },
  { t: "Suivi", icon: Repeat },
  { t: "Ventes", icon: Handshake },
];

const W = 1488;
const H = 470;
const COLS = 5;
const X0 = 150;
const DX = (W - 2 * X0) / (COLS - 1);
const Y1 = 110;
const Y2 = 360;

const pos = (i: number) => (i < COLS ? { x: X0 + i * DX, y: Y1 } : { x: X0 + (COLS - 1 - (i - COLS)) * DX, y: Y2 });

const PATH = (() => {
  const a = pos(0);
  const b = pos(4);
  const c = pos(5);
  const d = pos(9);
  return `M ${a.x} ${a.y} L ${b.x} ${b.y} C ${b.x + 170} ${b.y}, ${c.x + 170} ${c.y}, ${c.x} ${c.y} L ${d.x} ${d.y}`;
})();

export default function AcquisitionSystemDiagram() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setActive((a) => (a + 1) % (NODES.length + 2)), 650);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <div className="glass relative h-full overflow-hidden rounded-[28px]">
      <div className="dot-grid absolute inset-0 opacity-60" />
      <svg className="absolute inset-0" width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="sysg" x1="0" x2="1">
            <stop offset="0" stopColor="#3aa0ff" />
            <stop offset="1" stopColor="#0078e8" />
          </linearGradient>
        </defs>
        <path d={PATH} fill="none" stroke="#0078e8" strokeOpacity=".14" strokeWidth="18" strokeLinecap="round" />
        <motion.path
          d={PATH}
          fill="none"
          stroke="url(#sysg)"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.6, ease: "easeInOut" }}
        />
        <path d={PATH} fill="none" stroke="#fff" strokeWidth="2" className="dash-flow" opacity=".9" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} r="8" fill="#ff7a1a" stroke="#fff" strokeWidth="2.5">
            <animateMotion dur="7s" begin={`${i * 1.15}s`} repeatCount="indefinite" path={PATH} />
          </circle>
        ))}
        {/* center machine */}
        <g transform={`translate(${W / 2} ${(Y1 + Y2) / 2})`}>
          <circle r="54" fill="#071d49" />
          <text y="-8" textAnchor="middle" fontSize="13" fontWeight="800" fill="#8cc4ff">
            SYSTÈME
          </text>
          <text y="12" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
            D’ACQUISITION
          </text>
        </g>
      </svg>
      <motion.div
        className="absolute text-[#9fd0ff]"
        style={{ left: `calc(50% - 132px)`, top: `${(((Y1 + Y2) / 2 - 34) / H) * 100}%` }}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      >
        <Cog size={68} />
      </motion.div>
      <motion.div
        className="absolute text-[#9fd0ff]"
        style={{ left: `calc(50% + 66px)`, top: `${(((Y1 + Y2) / 2 - 30) / H) * 100}%` }}
        animate={reduce ? undefined : { rotate: -360 }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
      >
        <Cog size={60} />
      </motion.div>

      {NODES.map((n, i) => {
        const p = pos(i);
        const Icon = n.icon;
        const on = reduce || active >= i + 1;
        const last = i === NODES.length - 1;
        return (
          <motion.div
            key={n.t}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.12, type: "spring", stiffness: 200, damping: 18 }}
            className="absolute flex w-[170px] -translate-x-1/2 -translate-y-1/2 flex-col items-center"
            style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
          >
            <motion.div
              animate={{
                backgroundColor: on ? (last ? "#16a34a" : "#0078e8") : "#ffffff",
                color: on ? "#ffffff" : "#0078e8",
                scale: active === i + 1 ? 1.12 : 1,
              }}
              transition={{ duration: 0.3 }}
              className="grid h-[76px] w-[76px] place-items-center rounded-[22px] shadow-[0_14px_30px_-12px_rgba(0,120,232,.8)] ring-4 ring-white"
            >
              <Icon size={34} />
            </motion.div>
            <div className="mt-2 rounded-full bg-white/90 px-3 py-1 text-center text-[17px] font-extrabold text-ink shadow-sm">
              <span className="mr-1 text-brand">{i + 1}.</span>
              {n.t}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
