"use client";

import { motion } from "motion/react";
import { Award, Eye, Handshake, PhoneCall, Repeat, Star, UserRound } from "lucide-react";
import SlideShell from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";
import { LinkedInLogo, InstagramLogo } from "@/components/ui/BrandIcons";

const STAGES = [
  { t: "Visibilité", d: "Être découvert par votre cible.", icon: Eye },
  { t: "Notoriété", d: "Rester présent dans son esprit.", icon: Repeat },
  { t: "Crédibilité", d: "Démontrer votre expertise.", icon: Award },
  { t: "Confiance", d: "Réduire les incertitudes avant l’achat.", icon: Handshake },
  { t: "Opportunité", d: "Déclencher une prise de contact.", icon: PhoneCall },
];

function Illustration({ i }: { i: number }) {
  switch (i) {
    case 0:
      return (
        <div className="flex h-full items-center justify-center gap-2">
          <div className="w-[120px] rounded-lg bg-white p-2 shadow-sm ring-1 ring-[#e3eaf3]">
            <div className="flex items-center gap-1.5">
              <LinkedInLogo size={14} />
              <div className="h-1.5 w-12 rounded-full bg-[#dfe7f1]" />
            </div>
            <div className="mt-1.5 h-10 rounded bg-gradient-to-br from-sky to-[#9fd0ff]" />
          </div>
          <InstagramLogo size={30} />
        </div>
      );
    case 1:
      return (
        <div className="flex h-full items-center justify-center gap-1.5">
          {[0, 1, 2].map((k) => (
            <motion.div
              key={k}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, delay: k * 0.25 }}
              className="grid h-12 w-12 place-items-center rounded-xl bg-white text-[11px] font-extrabold text-brand shadow-sm ring-1 ring-[#e3eaf3]"
            >
              J+{k * 3 + 1}
            </motion.div>
          ))}
        </div>
      );
    case 2:
      return (
        <div className="flex h-full items-center justify-center">
          <div className="w-[150px] rounded-lg bg-white p-2 shadow-sm ring-1 ring-[#e3eaf3]">
            <div className="text-[10px] font-extrabold text-deep">Guide : lire son bilan</div>
            {[80, 60, 70].map((w) => (
              <div key={w} className="mt-1 h-1.5 rounded-full bg-[#dfe7f1]" style={{ width: `${w}%` }} />
            ))}
            <div className="mt-1.5 flex items-end gap-1">
              {[10, 16, 12, 20, 24].map((h, k) => (
                <div key={k} className="w-3 rounded-sm bg-brand" style={{ height: h }} />
              ))}
            </div>
          </div>
        </div>
      );
    case 3:
      return (
        <div className="flex h-full items-center justify-center">
          <div className="w-[150px] rounded-lg bg-white p-2 shadow-sm ring-1 ring-[#e3eaf3]">
            <div className="flex gap-0.5 text-amber-400">
              {[0, 1, 2, 3, 4].map((k) => (
                <Star key={k} size={13} fill="currentColor" />
              ))}
            </div>
            <div className="mt-1 text-[10px] font-semibold italic text-muted">Étude de cas · avis client</div>
            <div className="mt-1 h-1.5 w-4/5 rounded-full bg-[#dfe7f1]" />
          </div>
        </div>
      );
    default:
      return (
        <div className="flex h-full items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 1.3, repeat: Infinity }}
            className="flex items-center gap-2 rounded-full bg-good px-4 py-2 text-[13px] font-extrabold text-white shadow-lg"
          >
            <PhoneCall size={15} /> Prise de contact
          </motion.div>
        </div>
      );
  }
}

export default function Slide11() {
  return (
    <SlideShell
      number={11}
      kicker="L’attention : le point de départ"
      title={"Même la meilleure offre ne peut pas générer de clients\nsi **personne ne la découvre**."}
    >
      <div className="flex h-full flex-col">
        <div className="relative">
          {/* journey path */}
          <svg className="absolute left-0 right-0 top-[88px] h-[30px] w-full" viewBox="0 0 1488 30" preserveAspectRatio="none">
            <line x1="142" y1="15" x2="1346" y2="15" stroke="#0078e8" strokeOpacity=".15" strokeWidth="8" strokeLinecap="round" />
            <motion.line
              x1="142"
              y1="15"
              x2="1346"
              y2="15"
              stroke="url(#jg)"
              strokeWidth="8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, delay: 0.5, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="jg" x1="0" x2="1">
                <stop offset="0" stopColor="#9fd0ff" />
                <stop offset="1" stopColor="#16a34a" />
              </linearGradient>
            </defs>
          </svg>
          {/* prospect moving */}
          <motion.div
            className="absolute top-[77px] z-20 flex flex-col items-center"
            initial={{ left: 142 - 26 }}
            animate={{ left: [142 - 26, 443 - 26, 744 - 26, 1045 - 26, 1346 - 26] }}
            transition={{ duration: 6, delay: 0.6, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut", times: [0, 0.25, 0.5, 0.75, 1] }}
          >
            <div className="grid h-[52px] w-[52px] place-items-center rounded-full bg-[#ff7a1a] text-white shadow-[0_10px_24px_-8px_rgba(255,122,26,.9)] ring-4 ring-white">
              <UserRound size={26} />
            </div>
            <span className="mt-1 rounded-full bg-[#ff7a1a] px-2 py-0.5 text-[11px] font-extrabold text-white">Prospect</span>
          </motion.div>

          <div className="relative grid grid-cols-5 gap-4">
            {STAGES.map((s, i) => {
              const Icon = s.icon;
              const last = i === STAGES.length - 1;
              return (
                <Step key={s.t} n={i + 1} delay={0.3 + i * 0.15}>
                  <div className="flex flex-col items-center">
                    <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-muted">Étape {i + 1}</div>
                    <div className={`mt-1 text-[24px] font-extrabold ${last ? "text-good" : "text-ink"}`}>{s.t}</div>
                    <div className="h-[100px]" />
                    <div className={`${last ? "ring-2 ring-green-300" : ""} glass-strong mt-2 w-full rounded-3xl p-4`}>
                      <div className="flex items-center gap-2">
                        <span className={`grid h-10 w-10 place-items-center rounded-xl ${last ? "bg-good" : "bg-brand"} text-white`}>
                          <Icon size={20} />
                        </span>
                        <span className="text-[17px] font-bold leading-snug text-ink">{s.d}</span>
                      </div>
                      <div className="mt-3 h-[96px] rounded-2xl bg-gradient-to-br from-[#f2f8ff] to-[#e3effc]">
                        <Illustration i={i} />
                      </div>
                    </div>
                  </div>
                </Step>
              );
            })}
          </div>
        </div>

        <Step n={6} className="mt-auto">
          <div className="flex items-stretch gap-5">
            <div className="glass flex flex-1 items-center gap-5 rounded-3xl p-5">
              <div className="flex flex-wrap gap-1.5" style={{ width: 210 }}>
                {Array.from({ length: 40 }).map((_, k) => (
                  <span key={k} className={`h-3.5 w-3.5 rounded-full ${k % 13 === 0 ? "bg-brand" : "bg-[#cdd6e2]"}`} />
                ))}
              </div>
              <div>
                <div className="text-[19px] font-extrabold text-muted">Visibilité large</div>
                <div className="text-[16px] font-semibold text-muted">Beaucoup de personnes… rarement les bonnes.</div>
              </div>
            </div>
            <div className="glass-strong flex flex-1 items-center gap-5 rounded-3xl p-5 ring-2 ring-[#0078e8]/30">
              <div className="flex flex-wrap gap-1.5" style={{ width: 210 }}>
                {Array.from({ length: 12 }).map((_, k) => (
                  <motion.span
                    key={k}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity, delay: k * 0.1 }}
                    className="h-5 w-5 rounded-full bg-brand"
                  />
                ))}
              </div>
              <div>
                <div className="text-[19px] font-extrabold text-brand">Attention qualifiée</div>
                <div className="text-[16px] font-semibold text-ink">Moins de monde, mais vos clients idéaux : c’est elle qui crée des opportunités.</div>
              </div>
            </div>
          </div>
        </Step>
      </div>
    </SlideShell>
  );
}
