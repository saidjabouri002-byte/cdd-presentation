"use client";

import { motion } from "motion/react";
import { CalendarCheck, Check, CheckCheck, Download, FileText, Phone, Send } from "lucide-react";
import { WhatsAppLogo } from "@/components/ui/BrandIcons";

export function CalendarMockup() {
  const days = ["Lun", "Mar", "Mer", "Jeu", "Ven"];
  const slots = ["09:00", "10:00", "11:00", "14:30", "16:00"];
  return (
    <div className="h-full overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-26px_rgba(7,59,145,.6)] ring-1 ring-[#e3eaf3]">
      <div className="flex items-center justify-between border-b border-[#eef2f7] px-4 py-2.5">
        <div className="flex items-center gap-2 text-[14px] font-extrabold text-ink">
          <CalendarCheck size={16} className="text-brand" /> Diagnostic offert · 30 min
        </div>
        <span className="text-[12px] font-bold text-muted">Décembre 2026</span>
      </div>
      <div className="grid grid-cols-5 gap-1.5 p-3">
        {days.map((d, di) => (
          <div key={d} className="flex flex-col gap-1.5">
            <div className="text-center text-[12px] font-extrabold text-muted">{d}</div>
            {slots.map((s, si) => {
              const picked = di === 3 && si === 1;
              const taken = (di + si) % 3 === 0;
              return (
                <motion.div
                  key={s}
                  initial={picked ? { scale: 1 } : undefined}
                  animate={picked ? { scale: [1, 1.08, 1] } : undefined}
                  transition={picked ? { duration: 1.4, repeat: Infinity } : undefined}
                  className={`rounded-md py-1 text-center text-[11.5px] font-bold ${
                    picked ? "bg-brand text-white shadow-md" : taken ? "bg-[#f1f4f8] text-[#b5bfcd] line-through" : "bg-sky text-deep"
                  }`}
                >
                  {s}
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="mx-3 flex items-center gap-2 rounded-xl bg-green-50 px-3 py-2 text-[13px] font-bold text-good">
        <Check size={15} strokeWidth={3} /> Jeudi 10:00 confirmé · rappel automatique la veille
      </div>
    </div>
  );
}

export function FormMockup({ title = "Réservez votre diagnostic" }: { title?: string }) {
  return (
    <div className="h-full rounded-2xl bg-white p-4 shadow-[0_20px_50px_-26px_rgba(7,59,145,.6)] ring-1 ring-[#e3eaf3]">
      <div className="text-[15px] font-extrabold text-ink">{title}</div>
      {["Nom et prénom", "Entreprise", "Téléphone"].map((f, i) => (
        <div key={f} className="mt-2">
          <div className="text-[11px] font-bold text-muted">{f}</div>
          <div className="mt-0.5 h-8 rounded-lg bg-[#f4f7fb] px-2 text-[12px] font-semibold leading-8 text-ink ring-1 ring-[#e3eaf3]">
            {["Karim B.", "Société Exemple SARL", "06 •• •• •• ••"][i]}
          </div>
        </div>
      ))}
      <div className="mt-3 rounded-full bg-brand py-2 text-center text-[13px] font-extrabold text-white">Continuer →</div>
    </div>
  );
}

export function WhatsAppMockup() {
  const msgs = [
    { me: false, t: "Bonjour, je souhaite des informations sur votre offre Finance 360°." },
    { me: true, t: "Bonjour Karim 👋 Merci pour votre message ! Pour bien vous orienter : combien de salariés compte votre entreprise ?" },
    { me: false, t: "12 salariés, nous sommes à Tanger." },
    { me: true, t: "Parfait. Je vous propose un appel de 15 min demain à 10h ?" },
  ];
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-[#efeae2] shadow-[0_20px_50px_-26px_rgba(7,59,145,.6)] ring-1 ring-[#e3eaf3]">
      <div className="flex items-center gap-2 bg-[#075e54] px-3 py-2 text-white">
        <WhatsAppLogo size={22} />
        <div className="flex-1">
          <div className="text-[13px] font-extrabold">Atlas Conseil</div>
          <div className="text-[10px] text-white/70">Compte professionnel · en ligne</div>
        </div>
        <Phone size={15} />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        {msgs.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.5 + i * 0.7 }}
            className={`max-w-[82%] rounded-lg px-2.5 py-1.5 text-[12px] font-semibold leading-snug shadow-sm ${
              m.me ? "self-end bg-[#d9fdd3] text-ink" : "self-start bg-white text-ink"
            }`}
          >
            {m.t}
            {m.me && <CheckCheck size={12} className="ml-1 inline text-[#53bdeb]" />}
          </motion.div>
        ))}
      </div>
      <div className="flex items-center gap-2 bg-[#f0f2f5] px-3 py-2">
        <div className="h-7 flex-1 rounded-full bg-white" />
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#00a884] text-white">
          <Send size={13} />
        </span>
      </div>
    </div>
  );
}

export function ResourceMockup() {
  return (
    <div className="h-full rounded-2xl bg-white p-4 shadow-[0_20px_50px_-26px_rgba(7,59,145,.6)] ring-1 ring-[#e3eaf3]">
      <div className="flex gap-3">
        <div className="relative h-[120px] w-[90px] shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-[#0b84ff] to-[#073b91] p-2 text-white shadow-lg">
          <FileText size={18} />
          <div className="mt-2 text-[11px] font-extrabold leading-tight">Guide gratuit</div>
          <div className="text-[9px] font-semibold text-white/80">5 indicateurs financiers à suivre chaque mois</div>
        </div>
        <div className="flex-1">
          <div className="text-[14px] font-extrabold leading-tight text-ink">Diagnostic financier gratuit</div>
          <div className="mt-1 text-[12px] font-semibold text-muted">Recevez le guide + une analyse de votre situation.</div>
          <div className="mt-2 h-7 rounded-lg bg-[#f4f7fb] ring-1 ring-[#e3eaf3]" />
          <div className="mt-1.5 h-7 rounded-lg bg-[#f4f7fb] ring-1 ring-[#e3eaf3]" />
        </div>
      </div>
      <div className="mt-3 flex items-center justify-center gap-2 rounded-full bg-good py-2 text-[13px] font-extrabold text-white">
        <Download size={14} /> Recevoir le guide
      </div>
    </div>
  );
}

export function MiniCrmMockup() {
  const cols = [
    { t: "Nouveau", n: ["Karim B.", "Leila M."] },
    { t: "Suivi J+3", n: ["Omar C."] },
    { t: "RDV", n: ["Nadia A."] },
  ];
  return (
    <div className="h-full rounded-2xl bg-white p-3 shadow-[0_20px_50px_-26px_rgba(7,59,145,.6)] ring-1 ring-[#e3eaf3]">
      <div className="mb-2 text-[13px] font-extrabold text-ink">CRM · séquence de suivi</div>
      <div className="grid grid-cols-3 gap-2">
        {cols.map((c, ci) => (
          <div key={c.t} className="rounded-lg bg-[#f4f7fb] p-1.5">
            <div className="text-[10.5px] font-extrabold uppercase text-muted">{c.t}</div>
            {c.n.map((n, i) => (
              <motion.div
                key={n}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + ci * 0.25 + i * 0.1 }}
                className="mt-1 rounded-md bg-white px-1.5 py-1 text-[11px] font-bold text-ink shadow-sm"
              >
                {n}
              </motion.div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 rounded-lg bg-sky px-2 py-1.5 text-[11.5px] font-bold text-deep">Email J+1 · conseil utile · J+3 · étude de cas · J+7 · appel</div>
    </div>
  );
}

export function QualificationMockup() {
  const q = ["Taille de l’entreprise", "Besoin principal", "Délai souhaité", "Budget indicatif"];
  return (
    <div className="h-full rounded-2xl bg-white p-4 shadow-[0_20px_50px_-26px_rgba(7,59,145,.6)] ring-1 ring-[#e3eaf3]">
      <div className="text-[14px] font-extrabold text-ink">Qualification en 4 questions</div>
      {q.map((x, i) => (
        <motion.div
          key={x}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 + i * 0.3 }}
          className="mt-2 flex items-center gap-2 rounded-lg bg-green-50 px-2.5 py-1.5 text-[13px] font-bold text-ink"
        >
          <span className="grid h-5 w-5 place-items-center rounded-full bg-good text-white">
            <Check size={12} strokeWidth={3} />
          </span>
          {x}
        </motion.div>
      ))}
      <div className="mt-2.5 rounded-lg bg-navy px-3 py-1.5 text-center text-[12.5px] font-extrabold text-white">Prospect qualifié → appel planifié</div>
    </div>
  );
}
