"use client";

import { motion } from "motion/react";
import { CalendarCheck, Clock, Coins, Gauge, Heart, Infinity as InfinityIcon, MousePointerClick, Search, SlidersHorizontal, Target, Users } from "lucide-react";
import SlideShell from "@/components/ui/SlideShell";
import Step from "@/components/ui/Step";
import { GoogleLogo, MetaLogo } from "@/components/ui/BrandIcons";

const NODE_W = 200;

function Node({ x, y, title, sub, icon, children, delay }: { x: number; y: number; title: string; sub: string; icon: React.ReactNode; children?: React.ReactNode; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-strong absolute rounded-2xl p-3"
      style={{ left: x, top: y, width: NODE_W }}
    >
      <div className="flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-sky text-brand">{icon}</span>
        <span className="text-[16px] font-extrabold text-ink">{title}</span>
      </div>
      <div className="mt-1 text-[12.5px] font-semibold leading-snug text-muted">{sub}</div>
      {children}
    </motion.div>
  );
}

const COMPARE = [
  { k: "Vitesse", icon: Clock, org: "Progressive : se construit dans le temps", ads: "Rapide : visibilité dès le lancement" },
  { k: "Investissement", icon: Coins, org: "Surtout du temps et de la régularité", ads: "Un budget média + des créations" },
  { k: "Contrôle", icon: SlidersHorizontal, org: "Portée dépendante des plateformes", ads: "Ciblage, budget et diffusion pilotables" },
  { k: "Valeur long terme", icon: InfinityIcon, org: "Le contenu reste et construit l’autorité", ads: "La diffusion s’arrête avec le budget" },
];

export default function Slide13() {
  const metaY = 0;
  const googleY = 190;
  return (
    <SlideShell
      number={13}
      kicker="Accélérer avec la publicité"
      title={"La publicité accélère la visibilité d’une offre\nauprès d’une **audience ciblée**."}
    >
      <div className="flex h-full flex-col">
        <div className="relative h-[340px]">
          <svg className="absolute inset-0" width="1488" height="340">
            <defs>
              <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 z" fill="#0078e8" />
              </marker>
            </defs>
            {/* Meta row */}
            <path id="metaPath" d="M 210 70 L 900 70 C 1000 70, 1020 170, 1110 170" fill="none" stroke="#0064e0" strokeOpacity=".35" strokeWidth="3" className="dash-flow" markerEnd="url(#arr)" />
            {/* Google row */}
            <path id="googlePath" d="M 210 255 L 690 255 C 900 255, 980 180, 1110 175" fill="none" stroke="#34A853" strokeOpacity=".45" strokeWidth="3" className="dash-flow" markerEnd="url(#arr)" />
            <circle r="8" fill="#0064e0">
              <animateMotion dur="3.6s" repeatCount="indefinite" path="M 210 70 L 900 70 C 1000 70, 1020 170, 1110 170" />
            </circle>
            <circle r="8" fill="#34A853">
              <animateMotion dur="2.8s" repeatCount="indefinite" begin="0.6s" path="M 210 255 L 690 255 C 900 255, 980 180, 1110 175" />
            </circle>
          </svg>

          {/* Meta */}
          <Step n={1}>
            <div className="absolute flex h-[140px] w-[190px] flex-col justify-center rounded-3xl bg-white p-4 shadow-lg ring-1 ring-[#e3eaf3]" style={{ left: 0, top: metaY }}>
              <MetaLogo size={26} />
              <div className="mt-2 text-[20px] font-extrabold text-ink">Meta Ads</div>
              <div className="text-[12.5px] font-bold text-[#0064e0]">Facebook · Instagram</div>
              <div className="mt-1 text-[12px] font-semibold text-muted">Créer et générer la demande</div>
            </div>
            <Node x={240} y={metaY} title="Audience" sub="Toucher une audience ciblée (secteur, zone, centres d’intérêt)." icon={<Users size={17} />} delay={0.4} />
            <Node x={460} y={metaY} title="Découverte" sub="Faire découvrir l’offre." icon={<Target size={17} />} delay={0.55}>
              <div className="mt-1.5 rounded-lg bg-[#f4f6f9] p-1.5">
                <div className="flex items-center gap-1 text-[9px] font-bold text-muted">
                  <span className="h-3 w-3 rounded-full bg-deep" /> Atlas Conseil · Sponsorisé
                </div>
                <div className="mt-1 h-7 rounded bg-gradient-to-r from-[#0b84ff] to-[#073b91]" />
              </div>
            </Node>
            <Node x={680} y={metaY} title="Intérêt" sub="Recibler les personnes qui ont déjà interagi." icon={<Heart size={17} />} delay={0.7} />
          </Step>

          {/* Google */}
          <Step n={2}>
            <div className="absolute flex h-[140px] w-[190px] flex-col justify-center rounded-3xl bg-white p-4 shadow-lg ring-1 ring-[#e3eaf3]" style={{ left: 0, top: googleY }}>
              <GoogleLogo size={30} />
              <div className="mt-2 text-[20px] font-extrabold text-ink">Google Ads</div>
              <div className="text-[12.5px] font-bold text-[#34A853]">Réseau de recherche</div>
              <div className="mt-1 text-[12px] font-semibold text-muted">Capter une demande existante</div>
            </div>
            <Node x={240} y={googleY} title="Recherche active" sub="Le prospect cherche déjà une solution." icon={<Search size={17} />} delay={0.4}>
              <div className="mt-1.5 flex items-center gap-1 rounded-full bg-[#f4f6f9] px-2 py-1 text-[10px] font-bold text-ink ring-1 ring-[#e3eaf3]">
                <Search size={10} /> expert comptable tanger
              </div>
            </Node>
            <Node x={460} y={googleY} title="Annonce" sub="Exploiter l’intention d’achat." icon={<MousePointerClick size={17} />} delay={0.55}>
              <div className="mt-1.5 rounded-lg bg-[#f4f6f9] p-1.5">
                <div className="text-[9px] font-bold text-ink">Sponsorisé · atlas-conseil.ma</div>
                <div className="text-[10.5px] font-extrabold leading-tight text-[#1a0dab]">Expert-comptable à Tanger — Diagnostic offert</div>
              </div>
            </Node>
          </Step>

          {/* Landing page */}
          <Step n={3} className="absolute" style={{ left: 1120, top: 40, width: 368 }}>
            <div className="overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-28px_rgba(7,59,145,.6)] ring-2 ring-brand">
              <div className="bg-gradient-to-br from-[#0b84ff] to-[#073b91] p-4 text-white">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-white/70">Une seule landing page</div>
                <div className="mt-1 text-[18px] font-extrabold leading-tight">Reprenez le contrôle de vos finances</div>
              </div>
              <div className="space-y-1.5 p-4">
                {[90, 70, 80].map((w) => (
                  <div key={w} className="h-2 rounded-full bg-[#e3eaf3]" style={{ width: `${w}%` }} />
                ))}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  className="mt-2 flex items-center justify-center gap-2 rounded-full bg-good py-2 text-[14px] font-extrabold text-white"
                >
                  <CalendarCheck size={15} /> L’offre · Réserver
                </motion.div>
              </div>
            </div>
            <div className="mt-2 text-center text-[14px] font-bold text-deep">Les deux chemins mènent à la même offre</div>
          </Step>
        </div>

        {/* Comparison */}
        <Step n={4} className="mt-auto">
          <div className="glass rounded-3xl p-4">
            <div className="mb-2 flex items-center gap-3 px-1">
              <Gauge size={18} className="text-brand" />
              <span className="text-[16px] font-extrabold text-ink">Contenu organique ou publicité ?</span>
              <span className="text-[14px] font-semibold text-muted">— comparaison qualitative, les deux sont complémentaires</span>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {COMPARE.map((c, i) => {
                const Icon = c.icon;
                return (
                  <motion.div
                    key={c.k}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="rounded-2xl bg-white/80 p-3"
                  >
                    <div className="flex items-center gap-2 text-[16px] font-extrabold text-ink">
                      <Icon size={17} className="text-brand" /> {c.k}
                    </div>
                    <div className="mt-2 rounded-xl bg-[#f1f5fa] px-3 py-1.5 text-[13.5px] font-semibold text-ink">
                      <span className="font-extrabold text-muted">Organique : </span>
                      {c.org}
                    </div>
                    <div className="mt-1.5 rounded-xl bg-sky px-3 py-1.5 text-[13.5px] font-semibold text-ink">
                      <span className="font-extrabold text-brand">Publicité : </span>
                      {c.ads}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Step>
      </div>
    </SlideShell>
  );
}
