"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { ArrowRight, CalendarCheck, CircleCheckBig, ClipboardList, Database, Download, FileSignature, Lock, MessageCircle, Sparkles, Stethoscope } from "lucide-react";
import { NEEDS } from "@/lib/leads";
import { useDemo, useSlide } from "@/lib/store";

const CHANNELS = [
  { t: "Formulaire de contact", icon: ClipboardList },
  { t: "Demande de devis", icon: FileSignature },
  { t: "Réservation de RDV", icon: CalendarCheck },
  { t: "Diagnostic", icon: Stethoscope },
  { t: "Ressource gratuite", icon: Download },
  { t: "Conversation WhatsApp", icon: MessageCircle },
];

const DB = { x: 610, y: 190 };

export function LeadFlowDiagram() {
  const ys = CHANNELS.map((_, i) => 26 + i * 64);
  return (
    <div className="relative h-[384px] w-full">
      <svg className="absolute inset-0" width="100%" height="384" viewBox="0 0 860 384" preserveAspectRatio="none">
        {ys.map((y, i) => {
          const d = `M 250 ${y} C 420 ${y}, 450 ${DB.y}, ${DB.x - 90} ${DB.y}`;
          return (
            <g key={i}>
              <motion.path d={d} fill="none" stroke="#0078e8" strokeOpacity=".22" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }} />
              <circle r="6" fill="#ff7a1a">
                <animateMotion dur={`${2 + (i % 3) * 0.4}s`} begin={`${i * 0.35}s`} repeatCount="indefinite" path={d} />
              </circle>
            </g>
          );
        })}
      </svg>
      {CHANNELS.map((c, i) => {
        const Icon = c.icon;
        return (
          <motion.div
            key={c.t}
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.08 }}
            className="absolute left-0 flex h-[48px] w-[250px] items-center gap-2.5 rounded-xl bg-white px-3 shadow-sm ring-1 ring-[#e3eaf3]"
            style={{ top: ys[i] - 24 }}
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-sky text-brand">
              <Icon size={17} />
            </span>
            <span className="text-[15px] font-extrabold text-ink">{c.t}</span>
          </motion.div>
        );
      })}
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", delay: 0.5 }}
        className="absolute flex flex-col items-center"
        style={{ left: `${((DB.x - 90) / 860) * 100}%`, top: DB.y - 92, width: 240 }}
      >
        <svg width="150" height="150" viewBox="0 0 150 150">
          <defs>
            <linearGradient id="dbg" x1="0" x2="1">
              <stop offset="0" stopColor="#0b84ff" />
              <stop offset="1" stopColor="#073b91" />
            </linearGradient>
          </defs>
          {[0, 1, 2].map((k) => (
            <g key={k} transform={`translate(0 ${k * 36})`}>
              <path d="M15 30 v30 a60 18 0 0 0 120 0 v-30" fill="url(#dbg)" opacity={1 - k * 0.12} />
              <ellipse cx="75" cy="30" rx="60" ry="18" fill={k === 0 ? "#5fb3ff" : "#1f6fd1"} />
            </g>
          ))}
        </svg>
        <div className="-mt-1 rounded-full bg-navy px-4 py-1.5 text-center text-[15px] font-extrabold text-white shadow-lg">
          <Database size={15} className="mr-1 inline" /> Base clients centralisée
        </div>
      </motion.div>
    </div>
  );
}

const EXAMPLE = { name: "Youssef Amrani", company: "Amrani Architecture", phone: "06 12 34 56 78", need: NEEDS[1] };

export default function LeadCaptureDemo() {
  const { addLead, leads, lastCreatedId } = useDemo();
  const { numberOf, goToKey } = useSlide();
  const [form, setForm] = useState({ name: "", company: "", phone: "", need: NEEDS[0] });
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [flying, setFlying] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const newCol = useMemo(() => leads.filter((l) => l.stage === "nouveau" && l.status !== "lost"), [leads]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = {
      name: form.name.trim().length < 2,
      company: form.company.trim().length < 2,
      phone: form.phone.replace(/\D/g, "").length < 8,
    };
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    setFlying(form.name);
    setTimeout(() => {
      addLead({
        name: form.name.trim(),
        company: form.company.trim(),
        sector: "Démo en direct",
        phone: form.phone.trim(),
        need: form.need,
        value: 20000,
        stage: "nouveau",
        status: "open",
        source: "Landing page (démo)",
        lastContact: "À l’instant",
        attention: "À contacter rapidement",
        isNew: true,
        history: [{ when: "À l’instant", type: "formulaire", text: `Formulaire envoyé — besoin : ${form.need}.` }],
        tasks: [{ id: `t-${Date.now()}`, text: "Appeler dans l’heure", done: false }],
      });
      setFlying(null);
      setSent(true);
    }, 1100);
  };

  const field = (key: "name" | "company" | "phone", label: string, placeholder: string) => (
    <label className="block">
      <span className="text-[13px] font-extrabold text-muted">{label}</span>
      <input
        value={form[key]}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
        placeholder={placeholder}
        className={`mt-1 h-11 w-full rounded-xl bg-white px-3 text-[16px] font-semibold text-ink outline-none ring-1 transition focus:ring-2 focus:ring-brand ${
          errors[key] ? "ring-bad" : "ring-[#dbe5f0]"
        }`}
      />
    </label>
  );

  return (
    <div className="flex h-full flex-col gap-4" data-no-nav-keys>
      <form onSubmit={submit} className="glass-strong relative rounded-[28px] p-5" data-no-nav>
        <div className="flex items-center justify-between">
          <div className="text-[18px] font-extrabold text-ink">Démonstration : collecter un lead</div>
          <button
            type="button"
            onClick={() => {
              setForm(EXAMPLE);
              setErrors({});
            }}
            className="flex items-center gap-1 rounded-full bg-sky px-3 py-1 text-[13px] font-extrabold text-brand hover:bg-[#cfe6ff]"
          >
            <Sparkles size={13} /> Remplir un exemple
          </button>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {field("name", "Nom", "Ex. : Youssef Amrani")}
          {field("company", "Entreprise", "Ex. : Amrani Architecture")}
          {field("phone", "Téléphone", "06 •• •• •• ••")}
          <label className="block">
            <span className="text-[13px] font-extrabold text-muted">Besoin principal</span>
            <select
              value={form.need}
              onChange={(e) => setForm((f) => ({ ...f, need: e.target.value }))}
              className="mt-1 h-11 w-full rounded-xl bg-white px-3 text-[15px] font-semibold text-ink outline-none ring-1 ring-[#dbe5f0] focus:ring-2 focus:ring-brand"
            >
              {NEEDS.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
        </div>
        <button
          type="submit"
          disabled={!!flying}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-3 text-[17px] font-extrabold text-white shadow-[0_12px_24px_-10px_rgba(0,120,232,.9)] transition hover:bg-[#006ad0] disabled:opacity-60"
        >
          Envoyer ma demande <ArrowRight size={18} />
        </button>
        <div className="mt-2 flex items-center gap-1.5 text-[12px] font-semibold text-muted">
          <Lock size={12} /> Données fictives · stockées uniquement dans cette page (aucun envoi)
        </div>

        <AnimatePresence>
          {flying && (
            <motion.div
              initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              animate={{ opacity: [1, 1, 0.9], x: [0, 40, 80], y: [0, 180, 300], scale: [1, 0.9, 0.6] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.05, ease: "easeIn" }}
              className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 rounded-xl bg-white px-4 py-2.5 text-[15px] font-extrabold text-ink shadow-2xl ring-2 ring-brand"
            >
              🧾 {flying}
            </motion.div>
          )}
        </AnimatePresence>
      </form>

      <div className="glass relative flex-1 overflow-hidden rounded-[28px] p-4">
        <div className="flex items-center justify-between">
          <div className="text-[14px] font-extrabold uppercase tracking-[0.14em] text-brand">CRM · colonne « Nouveau lead »</div>
          <span className="rounded-full bg-brand px-2.5 py-0.5 text-[13px] font-extrabold text-white">{newCol.length}</span>
        </div>
        <div className="mt-2 flex flex-col gap-2">
          <AnimatePresence initial={false}>
            {newCol.slice(0, 3).map((l) => (
              <motion.div
                key={l.id}
                initial={{ opacity: 0, y: -20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex items-center justify-between rounded-xl bg-white px-3 py-2 shadow-sm ${l.id === lastCreatedId ? "ring-2 ring-good" : ""}`}
              >
                <div>
                  <div className="text-[15px] font-extrabold text-ink">{l.name}</div>
                  <div className="text-[12.5px] font-semibold text-muted">
                    {l.company} · {l.need}
                  </div>
                </div>
                {l.id === lastCreatedId && <span className="rounded-full bg-good px-2 py-0.5 text-[11px] font-extrabold text-white">NOUVEAU</span>}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <AnimatePresence>
          {sent && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              onClick={() => goToKey("crm")}
              className="absolute bottom-3 left-4 right-4 flex items-center justify-center gap-2 rounded-full bg-good py-2 text-[15px] font-extrabold text-white shadow-lg"
            >
              <CircleCheckBig size={17} /> Lead ajouté au CRM — le voir slide {numberOf("crm")} <ArrowRight size={16} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
