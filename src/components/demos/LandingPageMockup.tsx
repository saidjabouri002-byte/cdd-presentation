"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CalendarCheck, Check, ChevronDown, CirclePlay, Quote, TriangleAlert, Video } from "lucide-react";

export const SECTIONS = [
  { id: 1, name: "Une promesse claire", q: "« Est-ce pour moi ? Qu’est-ce que j’y gagne ? »", why: "En quelques secondes, le visiteur comprend à qui s’adresse l’offre et quel résultat elle apporte." },
  { id: 2, name: "Les problèmes du client", q: "« Est-ce qu’ils comprennent ma situation ? »", why: "Décrire ses difficultés avec ses mots crée l’identification : il se sent compris." },
  { id: 3, name: "La transformation proposée", q: "« À quoi ressemblera ma situation après ? »", why: "On montre le passage de la situation actuelle à la situation désirée." },
  { id: 4, name: "Votre solution ou méthodologie", q: "« Comment allez-vous y arriver ? »", why: "Une méthode en étapes rend le résultat crédible et rassure sur le sérieux." },
  { id: 5, name: "Les prestations et bénéfices", q: "« Qu’est-ce qui est inclus concrètement ? »", why: "Le contenu de l’offre est clair, chaque prestation est reliée à un bénéfice." },
  { id: 6, name: "Les preuves et témoignages", q: "« D’autres l’ont-ils fait avec succès ? »", why: "Cas clients, témoignages réels (avec accord), références : la preuve réduit le risque perçu." },
  { id: 7, name: "Les réponses aux objections", q: "« Et si… ? Combien ? Combien de temps ? »", why: "Une FAQ lève les derniers freins avant la prise de contact." },
  { id: 8, name: "Un appel à l’action", q: "« Que dois-je faire maintenant ? »", why: "Une seule action, répétée et visible : « Réserver un rendez-vous de diagnostic »." },
];

function Marker({ n, active, onClick }: { n: number; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`absolute right-2 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-[14px] font-extrabold ring-4 ring-white transition ${
        active ? "scale-110 bg-brand text-white" : "bg-navy text-white hover:bg-brand"
      }`}
      aria-label={`Section ${n}`}
    >
      {n}
    </button>
  );
}

function Sec({
  n,
  active,
  onSelect,
  children,
  className = "",
}: {
  n: number;
  active: number;
  onSelect: (n: number) => void;
  children: React.ReactNode;
  className?: string;
}) {
  const on = active === n;
  return (
    <motion.div
      initial={{ opacity: 0, x: -14 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.25 + n * 0.08 }}
      onClick={() => onSelect(n)}
      className={`relative cursor-pointer px-5 transition ${on ? "bg-[#eaf4ff] outline-2 outline-brand" : "hover:bg-[#f6f9fd]"} ${className}`}
    >
      {children}
      <Marker n={n} active={on} onClick={() => onSelect(n)} />
    </motion.div>
  );
}


export default function LandingPageMockup() {
  const [active, setActive] = useState(1);
  const [vsl, setVsl] = useState(true);
  const sec = SECTIONS[active - 1];

  return (
    <div className="flex h-full gap-8">
      {/* Mockup */}
      <div className="relative w-[470px] shrink-0">
        <div className="h-full overflow-hidden rounded-[22px] bg-white shadow-[0_30px_60px_-28px_rgba(7,59,145,.55)] ring-1 ring-[#dfe7f1]">
          <div className="flex items-center justify-between border-b border-[#eef2f7] px-5 py-2">
            <div className="flex items-center gap-2 text-[12px] font-extrabold text-deep">
              <span className="h-4 w-4 rounded bg-deep" /> Atlas Conseil Comptable
            </div>
            <span className="rounded-full bg-good px-2.5 py-0.5 text-[10px] font-extrabold text-white">Diagnostic offert</span>
          </div>

          <Sec n={1} active={active} onSelect={setActive} className="bg-gradient-to-br from-[#0b84ff] to-[#073b91] py-3 text-white">
            <div className="text-[16px] font-extrabold leading-tight">Reprenez le contrôle de vos finances en 90 jours</div>
            <div className="mt-1 text-[10.5px] text-white/80">Accompagnement comptable pour dirigeants de PME de services</div>
            <AnimatePresence>
              {vsl && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 64, opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="relative mt-2 overflow-hidden rounded-lg bg-[#041537]"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#1e6fd9,transparent_60%)]" />
                  <div className="absolute inset-0 grid place-items-center">
                    <motion.div animate={{ scale: [1, 1.12, 1] }} transition={{ duration: 1.6, repeat: Infinity }}>
                      <CirclePlay size={30} className="text-white" />
                    </motion.div>
                  </div>
                  <div className="absolute bottom-1.5 left-2 rounded bg-black/40 px-1.5 text-[9.5px] font-bold">VSL · 3 min — Découvrez la méthode</div>
                  <div className="absolute bottom-0 left-0 h-1 w-1/3 bg-[#ff7a1a]" />
                </motion.div>
              )}
            </AnimatePresence>
            <div className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-[10.5px] font-extrabold text-brand">Réserver mon diagnostic →</div>
          </Sec>

          <Sec n={2} active={active} onSelect={setActive} className="py-2.5">
            <div className="text-[11.5px] font-extrabold text-ink">Vous reconnaissez-vous ?</div>
            <div className="mt-1 grid grid-cols-3 gap-1.5">
              {["Trésorerie floue", "Échéances stressantes", "Papiers dispersés"].map((t) => (
                <div key={t} className="flex items-center gap-1 rounded-md bg-red-50 px-1.5 py-1 text-[9.5px] font-bold text-bad">
                  <TriangleAlert size={10} /> {t}
                </div>
              ))}
            </div>
          </Sec>

          <Sec n={3} active={active} onSelect={setActive} className="py-2.5">
            <div className="flex items-center gap-2 text-[10px] font-bold">
              <span className="rounded-md bg-[#f1f4f8] px-2 py-1 text-[#6b778b]">Aujourd’hui : subir</span>
              <span className="text-brand">→</span>
              <span className="rounded-md bg-green-50 px-2 py-1 text-good">Demain : piloter avec des chiffres fiables</span>
            </div>
          </Sec>

          <Sec n={4} active={active} onSelect={setActive} className="py-2.5">
            <div className="text-[11.5px] font-extrabold text-ink">La méthode en 3 étapes</div>
            <div className="mt-1 flex gap-1.5">
              {["Diagnostic", "Organisation", "Pilotage"].map((t, i) => (
                <div key={t} className="flex-1 rounded-md bg-sky px-2 py-1 text-[9.5px] font-extrabold text-deep">
                  {i + 1}. {t}
                </div>
              ))}
            </div>
          </Sec>

          <Sec n={5} active={active} onSelect={setActive} className="py-2.5">
            <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
              {["Tableau de bord mensuel", "Calendrier des échéances", "Collecte simplifiée", "Interlocuteur dédié"].map((t) => (
                <div key={t} className="flex items-center gap-1 text-[9.5px] font-bold text-ink">
                  <Check size={10} className="text-good" strokeWidth={3} /> {t}
                </div>
              ))}
            </div>
          </Sec>

          <Sec n={6} active={active} onSelect={setActive} className="py-2.5">
            <div className="flex gap-2">
              {[0, 1].map((i) => (
                <div key={i} className="flex flex-1 items-start gap-1.5 rounded-md bg-[#f6f9fd] p-1.5 ring-1 ring-dashed ring-[#d5e0ee]">
                  <Quote size={11} className="shrink-0 text-brand" />
                  <div className="text-[9px] font-semibold italic text-[#8a97ab]">Emplacement témoignage client réel (avec accord)</div>
                </div>
              ))}
            </div>
          </Sec>

          <Sec n={7} active={active} onSelect={setActive} className="py-2">
            {["Combien de temps pour démarrer ?", "Dois-je changer de logiciel ?"].map((q) => (
              <div key={q} className="flex items-center justify-between border-b border-[#eef2f7] py-0.5 text-[9.5px] font-bold text-ink last:border-0">
                {q} <ChevronDown size={11} />
              </div>
            ))}
          </Sec>

          <Sec n={8} active={active} onSelect={setActive} className="py-3">
            <div className="flex items-center justify-center gap-2 rounded-full bg-good py-2 text-[12px] font-extrabold text-white shadow-md">
              <CalendarCheck size={14} /> Réserver un rendez-vous de diagnostic
            </div>
          </Sec>
        </div>
      </div>

      {/* Explanations */}
      <div className="flex flex-1 flex-col gap-4">
        <div className="grid grid-cols-2 gap-2">
          {SECTIONS.map((s) => (
            <motion.button
              key={s.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + s.id * 0.06 }}
              onClick={() => setActive(s.id)}
              className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition ${
                active === s.id ? "blue-panel text-white" : "bg-white/75 text-ink hover:bg-white"
              }`}
            >
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[14px] font-extrabold ${active === s.id ? "bg-white text-brand" : "bg-sky text-brand"}`}>
                {s.id}
              </span>
              <span className="text-[16px] font-extrabold leading-tight">{s.name}</span>
            </motion.button>
          ))}
        </div>

        <div className="glass-strong relative flex-1 overflow-hidden rounded-[28px] p-6">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
              <div className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-brand">Section {sec.id} / 8</div>
              <div className="mt-1 text-[30px] font-extrabold text-ink">{sec.name}</div>
              <div className="mt-3 rounded-2xl bg-sky/70 px-4 py-3 text-[20px] font-bold italic text-deep">Le prospect se demande : {sec.q}</div>
              <p className="mt-4 text-[20px] font-semibold leading-relaxed text-ink">{sec.why}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          onClick={() => setVsl((v) => !v)}
          className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${vsl ? "bg-navy text-white" : "bg-white/80 text-ink"}`}
        >
          <span className={`grid h-10 w-10 place-items-center rounded-xl ${vsl ? "bg-[#ff7a1a]" : "bg-sky text-brand"}`}>
            <Video size={20} />
          </span>
          <span className="flex-1">
            <span className="block text-[16px] font-extrabold">Option VSL {vsl ? "activée" : "désactivée"}</span>
            <span className={`block text-[14px] font-semibold ${vsl ? "text-white/75" : "text-muted"}`}>
              Une courte vidéo de vente présente l’offre et crée la confiance.
            </span>
          </span>
          <span className={`relative h-7 w-12 rounded-full transition ${vsl ? "bg-[#ff7a1a]" : "bg-[#cfd9e6]"}`}>
            <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${vsl ? "left-6" : "left-1"}`} />
          </span>
        </button>
      </div>
    </div>
  );
}
