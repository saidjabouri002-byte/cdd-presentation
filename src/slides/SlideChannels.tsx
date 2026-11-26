"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Database, Filter, Handshake, HeartHandshake, Mail, MessageSquareQuote, Search, UsersRound } from "lucide-react";
import SlideShell from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";
import { CountUp } from "@/components/ui/AnimatedKPI";
import {
  FacebookLogo,
  GoogleAdsLogo,
  GoogleLogo,
  GoogleMapsLogo,
  InstagramLogo,
  LinkedInLogo,
  MetaLogo,
  WhatsAppLogo,
  YouTubeLogo,
} from "@/components/ui/BrandIcons";

const W = 1488;
const NODE_W = 390;
const NODE_H = 118;
const ROWS = [0, 180, 360];
const HUB = { x: W / 2, y: 238 };

type Channel = { t: string; d: string; logos: React.ReactNode; color: string };

const CHANNELS: Channel[] = [
  {
    t: "Contenu organique",
    d: "Attirer et éduquer",
    color: "#0ea5e9",
    logos: (
      <>
        <InstagramLogo size={26} />
        <FacebookLogo size={26} />
        <LinkedInLogo size={26} />
        <YouTubeLogo size={22} />
      </>
    ),
  },
  {
    t: "Publicité payante",
    d: "Accélérer l’acquisition",
    color: "#0064e0",
    logos: (
      <>
        <MetaLogo size={20} />
        <GoogleAdsLogo size={26} />
      </>
    ),
  },
  {
    t: "SEO & Google Maps",
    d: "Capter les recherches actives",
    color: "#34A853",
    logos: (
      <>
        <GoogleLogo size={26} />
        <span className="grid h-[26px] w-[26px] place-items-center rounded-full bg-white ring-1 ring-[#e3eaf3]">
          <Search size={14} className="text-[#5b6b86]" />
        </span>
        <GoogleMapsLogo size={28} />
      </>
    ),
  },
  {
    t: "Networking",
    d: "Développer des relations professionnelles",
    color: "#073b91",
    logos: (
      <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-navy text-white">
        <Handshake size={17} />
      </span>
    ),
  },
  {
    t: "Prospection directe",
    d: "Initier des conversations qualifiées",
    color: "#0a66c2",
    logos: (
      <>
        <LinkedInLogo size={26} />
        <WhatsAppLogo size={26} />
        <span className="grid h-[26px] w-[26px] place-items-center rounded-md bg-[#ea4335] text-white">
          <Mail size={15} />
        </span>
      </>
    ),
  },
  {
    t: "Recommandations",
    d: "Exploiter la confiance existante",
    color: "#16a34a",
    logos: (
      <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-good text-white">
        <HeartHandshake size={17} />
      </span>
    ),
  },
];

/* left column: 0,1,2 · right column: 3,4,5 */
const nodePos = (i: number) => ({ x: i < 3 ? 0 : W - NODE_W, y: ROWS[i % 3] });
const anchor = (i: number) => {
  const p = nodePos(i);
  return { x: i < 3 ? p.x + NODE_W : p.x, y: p.y + NODE_H / 2 };
};
const pathFor = (i: number) => {
  const a = anchor(i);
  const hx = i < 3 ? HUB.x - 175 : HUB.x + 175;
  const mx = (a.x + hx) / 2;
  return `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${HUB.y}, ${hx} ${HUB.y}`;
};

export default function SlideChannels() {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) {
      setCount(24);
      return;
    }
    let interval: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      interval = setInterval(() => setCount((c) => c + 1), 520);
    }, 1800);
    return () => {
      clearTimeout(start);
      if (interval) clearInterval(interval);
    };
  }, [reduce]);

  return (
    <SlideShell
      kicker="Les 6 canaux d’acquisition client"
      title={"Ne dépendez pas **d’un seul canal**\npour attirer vos clients."}
    >
      <div className="relative h-full">
        <div className="relative h-[480px]">
          <svg className="absolute inset-0" width={W} height={480}>
            {CHANNELS.map((c, i) => (
              <g key={c.t}>
                <motion.path
                  d={pathFor(i)}
                  fill="none"
                  stroke={c.color}
                  strokeOpacity=".3"
                  strokeWidth="3"
                  strokeDasharray="6 7"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.5 + i * 0.12, duration: 0.8 }}
                />
                {!reduce &&
                  [0, 1].map((k) => (
                    <circle key={k} r="7" fill={c.color} stroke="#fff" strokeWidth="2">
                      <animateMotion dur={`${2.4 + (i % 3) * 0.35}s`} begin={`${1.2 + i * 0.3 + k * 1.3}s`} repeatCount="indefinite" path={pathFor(i)} />
                    </circle>
                  ))}
              </g>
            ))}
          </svg>

          {CHANNELS.map((c, i) => {
            const p = nodePos(i);
            return (
              <Step key={c.t} n={1 + Math.floor(i / 2)} delay={0.15 + (i % 2) * 0.12} className="absolute" style={{ left: p.x, top: p.y, width: NODE_W }}>
                <div className="glass-strong flex h-[118px] items-center gap-4 rounded-[24px] p-4" style={{ boxShadow: `inset 4px 0 0 ${c.color}, 0 18px 50px -22px rgba(7,59,145,.28)` }}>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-[20px] font-extrabold text-white" style={{ background: c.color }}>
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[21px] font-extrabold leading-tight text-ink">{c.t}</div>
                    <div className="text-[15px] font-semibold text-muted">{c.d}</div>
                    <div className="mt-2 flex items-center gap-2">{c.logos}</div>
                  </div>
                </div>
              </Step>
            );
          })}

          {/* central acquisition system */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 140, damping: 16 }}
            className="blue-panel absolute flex flex-col items-center rounded-[32px] p-5 text-white"
            style={{ left: HUB.x - 175, top: HUB.y - 150, width: 350, height: 300 }}
          >
            <div className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-[#bfe0ff]">Votre système d’acquisition</div>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex flex-col items-center">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/30">
                  <Filter size={32} />
                </span>
                <span className="mt-1.5 text-[15px] font-extrabold">Tunnel de vente</span>
              </div>
              <motion.span animate={{ x: [0, 6, 0] }} transition={{ duration: 1.2, repeat: Infinity }} className="text-[26px] font-extrabold">
                →
              </motion.span>
              <div className="flex flex-col items-center">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-brand">
                  <Database size={32} />
                </span>
                <span className="mt-1.5 text-[15px] font-extrabold">CRM</span>
              </div>
            </div>
            <div className="mt-auto w-full rounded-2xl bg-white/12 px-4 py-2.5 text-center ring-1 ring-white/20">
              <div className="flex items-center justify-center gap-2 text-[30px] font-extrabold leading-none">
                <UsersRound size={24} />
                <CountUp value={count} duration={0.4} />
              </div>
              <div className="mt-1 text-[12.5px] font-bold text-[#bfe0ff]">opportunités centralisées au même endroit</div>
            </div>
          </motion.div>
        </div>

        <Step n={4} className="absolute bottom-0 left-0 right-0">
          <div className="flex items-center justify-center gap-3 rounded-2xl bg-navy px-6 py-3.5 text-[20px] font-bold text-white">
            <MessageSquareQuote size={22} className="text-[#7cc0ff]" />
            <span>
              « Diversifiez vos sources d’acquisition, <span className="text-[#7cc0ff]">centralisez vos opportunités</span>. »
            </span>
          </div>
        </Step>
      </div>
    </SlideShell>
  );
}
