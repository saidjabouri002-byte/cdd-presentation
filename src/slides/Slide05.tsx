"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Calculator, CircleCheckBig, Languages, Ship, Stethoscope, TriangleAlert } from "lucide-react";
import SlideShell from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";

const SECTORS = {
  comptable: {
    label: "Cabinet comptable",
    icon: Calculator,
    expertise: "Accompagnement comptable",
    photo: "/images/secteur-comptable.jpg",
    now: ["Manque de visibilité financière", "Documents mal organisés", "Stress lié aux échéances fiscales", "Temps perdu dans l’administratif"],
    wish: ["Finances maîtrisées", "Obligations respectées", "Décisions basées sur les chiffres", "Plus de temps pour développer l’entreprise"],
  },
  transitaire: {
    label: "Transitaire",
    icon: Ship,
    expertise: "Coordination transport & douane",
    photo: "/images/secteur-transitaire.jpg",
    now: ["Marchandises bloquées en douane", "Documents incomplets ou non conformes", "Peu de visibilité sur les expéditions", "Coûts imprévus de stockage"],
    wish: ["Dédouanement plus fluide", "Dossiers conformes", "Suivi clair de chaque expédition", "Coûts anticipés"],
  },
  dentaire: {
    label: "Cabinet dentaire",
    icon: Stethoscope,
    expertise: "Soins dentaires expliqués",
    photo: "/images/secteur-dentaire.jpg",
    now: ["Douleur ou gêne au quotidien", "Peur du dentiste", "Manque de confiance dans son sourire", "Incertitude sur le coût des soins"],
    wish: ["Bouche saine et sans douleur", "Soins expliqués et rassurants", "Sourire retrouvé", "Plan de traitement clair et chiffré"],
  },
  anglais: {
    label: "Prof d’anglais",
    icon: Languages,
    expertise: "Cours d’anglais personnalisés",
    photo: "/images/secteur-anglais.jpg",
    now: ["Difficulté à s’exprimer à l’oral", "Peur de faire des erreurs", "Opportunités professionnelles manquées", "Progrès lents en apprenant seul"],
    wish: ["S’exprimer avec aisance", "Confiance en réunion et en entretien", "Nouvelles opportunités de carrière", "Progression suivie et mesurable"],
  },
} as const;

type Key = keyof typeof SECTORS;

export default function Slide05() {
  const [key, setKey] = useState<Key>("comptable");
  const s = SECTORS[key];

  return (
    <SlideShell
      number={5}
      kicker="Comprendre le problème et la transformation"
      title={"Votre client n’achète pas une prestation.\nIl cherche à **améliorer sa situation**."}
    >
      <div className="flex h-full flex-col">
        {/* Sector selector */}
        <div className="flex items-center gap-3">
          <span className="text-[15px] font-bold text-muted">Choisir un secteur :</span>
          <div className="flex gap-2 rounded-2xl bg-white/70 p-1 ring-1 ring-white">
            {(Object.keys(SECTORS) as Key[]).map((k) => {
              const Icon = SECTORS[k].icon;
              return (
                <button
                  key={k}
                  onClick={() => setKey(k)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-[15px] font-extrabold transition ${
                    key === k ? "bg-brand text-white shadow-md" : "text-muted hover:bg-white hover:text-ink"
                  }`}
                >
                  <Icon size={17} /> {SECTORS[k].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative mt-5 flex flex-1 items-stretch gap-0">
          {/* Situation actuelle */}
          <Step n={1} className="z-10 w-[440px]">
            <div className="glass h-full rounded-[28px] p-6 ring-1 ring-red-100">
              <div className="flex items-center gap-2 text-[14px] font-extrabold uppercase tracking-[0.16em] text-bad">
                <span className="h-3 w-3 rounded-full bg-bad" /> Situation actuelle
              </div>
              <AnimatePresence mode="wait">
                <motion.ul key={key} className="mt-5 space-y-3.5" initial="h" animate="s" exit="h" variants={{ s: { transition: { staggerChildren: 0.08 } } }}>
                  {s.now.map((t) => (
                    <motion.li
                      key={t}
                      variants={{ h: { opacity: 0, x: -16 }, s: { opacity: 1, x: 0 } }}
                      className="flex items-center gap-3 rounded-2xl bg-white/80 p-3.5 text-[18px] font-bold text-ink shadow-sm"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-red-50 text-bad">
                        <TriangleAlert size={19} />
                      </span>
                      {t}
                    </motion.li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </Step>

          {/* Bridge */}
          <Step n={2} className="relative flex-1">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 470" preserveAspectRatio="none">
              <defs>
                <linearGradient id="bridge" x1="0" x2="1">
                  <stop offset="0" stopColor="#dc2626" />
                  <stop offset=".5" stopColor="#0078e8" />
                  <stop offset="1" stopColor="#16a34a" />
                </linearGradient>
              </defs>
              <motion.path
                id="bridgePath"
                d="M 0 300 C 150 90, 450 90, 600 300"
                fill="none"
                stroke="url(#bridge)"
                strokeWidth="10"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, delay: 0.5 }}
              />
              <path d="M 0 300 C 150 90, 450 90, 600 300" fill="none" stroke="#fff" strokeWidth="2" className="dash-flow" opacity=".9" />
              {[0, 1, 2, 3].map((i) => (
                <circle key={i} r="9" fill="#fff" stroke="#0078e8" strokeWidth="4">
                  <animateMotion dur="3.2s" begin={`${i * 0.8}s`} repeatCount="indefinite" path="M 0 300 C 150 90, 450 90, 600 300" />
                </circle>
              ))}
              {[120, 220, 300, 380, 480].map((x) => (
                <line key={x} x1={x} x2={x} y1={x === 300 ? 145 : x === 220 || x === 380 ? 160 : 200} y2={420} stroke="#0078e8" strokeOpacity=".15" strokeWidth="4" />
              ))}
              <line x1="0" x2="600" y1="420" y2="420" stroke="#0078e8" strokeOpacity=".2" strokeWidth="4" />
            </svg>
            {/* Sector photo */}
            <div className="absolute left-1/2 top-0 z-10 w-[360px] -translate-x-1/2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-[190px] overflow-hidden rounded-[24px] bg-white p-1.5 shadow-[0_24px_50px_-22px_rgba(7,29,73,.6)] ring-1 ring-white"
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[19px]">
                    <Image src={s.photo} alt={s.label} fill sizes="360px" className="object-cover" />
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#071d49]/70 to-transparent" />
                    <span className="absolute bottom-2.5 left-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[13px] font-extrabold text-deep">
                      <s.icon size={14} /> {s.label}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="absolute left-1/2 top-[218px] z-10 -translate-x-1/2 text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={key}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="blue-panel whitespace-nowrap rounded-2xl px-6 py-4 text-white"
                >
                  <div className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-[#bfe0ff]">Votre expertise = le pont</div>
                  <div className="mt-1 text-[22px] font-extrabold">{s.expertise}</div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Step>

          {/* Situation désirée */}
          <Step n={3} className="z-10 w-[440px]">
            <div className="glass-strong h-full rounded-[28px] p-6 ring-2 ring-green-200">
              <div className="flex items-center gap-2 text-[14px] font-extrabold uppercase tracking-[0.16em] text-good">
                <span className="h-3 w-3 rounded-full bg-good" /> Situation désirée
              </div>
              <AnimatePresence mode="wait">
                <motion.ul key={key} className="mt-5 space-y-3.5" initial="h" animate="s" exit="h" variants={{ s: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } }}>
                  {s.wish.map((t) => (
                    <motion.li
                      key={t}
                      variants={{ h: { opacity: 0, x: 16 }, s: { opacity: 1, x: 0 } }}
                      className="flex items-center gap-3 rounded-2xl bg-green-50/80 p-3.5 text-[18px] font-bold text-ink"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-good text-white">
                        <CircleCheckBig size={19} />
                      </span>
                      {t}
                    </motion.li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </Step>
        </div>

        <Step n={3} delay={0.3}>
          <div className="mt-4 rounded-2xl bg-navy px-6 py-3.5 text-center text-[19px] font-bold text-white">
            Le client n’achète pas votre service : il achète{" "}
            <span className="text-[#7cc0ff]">le résultat et la transformation</span> que votre service lui permet d’obtenir.
          </div>
        </Step>
      </div>
    </SlideShell>
  );
}
