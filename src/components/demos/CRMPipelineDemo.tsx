"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  BellRing,
  Building2,
  CalendarCheck,
  Check,
  ClipboardList,
  GripVertical,
  Mail,
  MessageCircle,
  Phone,
  Plus,
  RotateCcw,
  StickyNote,
  Trophy,
  X,
  XCircle,
} from "lucide-react";
import { formatDH, STAGES, type HistoryItem, type Lead, type StageId } from "@/lib/leads";
import { useDemo } from "@/lib/store";
import { CountUp } from "@/components/ui/AnimatedKPI";

const H_ICON: Record<HistoryItem["type"], React.ReactNode> = {
  whatsapp: <MessageCircle size={14} />,
  appel: <Phone size={14} />,
  email: <Mail size={14} />,
  rdv: <CalendarCheck size={14} />,
  note: <StickyNote size={14} />,
  formulaire: <ClipboardList size={14} />,
};

function LeadCard({ lead, onOpen, onDragStart }: { lead: Lead; onOpen: () => void; onDragStart: (e: React.DragEvent) => void }) {
  const lost = lead.status === "lost";
  const won = lead.status === "won";
  return (
    <motion.div
      initial={lead.isNew ? { opacity: 0, scale: 0.8, y: -20 } : false}
      animate={{ opacity: lost ? 0.45 : 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
    >
    <div
      draggable
      onDragStart={onDragStart}
      onClick={onOpen}
      className={`group relative cursor-grab rounded-xl bg-white p-2.5 shadow-[0_6px_16px_-10px_rgba(7,29,73,.5)] ring-1 transition hover:-translate-y-0.5 hover:shadow-lg active:cursor-grabbing ${
        lead.isNew ? "ring-2 ring-good" : won ? "ring-green-200" : "ring-[#e6ecf3]"
      }`}
    >
      {lead.isNew && (
        <span className="absolute -top-2 right-2 rounded-full bg-good px-2 py-0.5 text-[10px] font-extrabold text-white shadow">NOUVEAU</span>
      )}
      <div className="flex items-start gap-1.5">
        <GripVertical size={14} className="mt-0.5 shrink-0 text-[#c3cdda]" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[14px] font-extrabold leading-tight text-ink">{lead.name}</div>
          <div className="truncate text-[12px] font-semibold text-muted">{lead.company}</div>
        </div>
      </div>
      <div className="mt-1.5 flex items-center justify-between">
        <span className="min-w-0 truncate rounded-md bg-sky px-1.5 py-0.5 text-[10.5px] font-bold text-deep">{lead.sector}</span>
        <span className={`shrink-0 whitespace-nowrap pl-1 text-[13px] font-extrabold tabular-nums ${won ? "text-good" : "text-ink"}`}>{formatDH(lead.value)}</span>
      </div>
      {lead.attention && !lost && !won && (
        <div className="mt-1.5 flex items-center gap-1 rounded-md bg-red-50 px-1.5 py-1 text-[11px] font-bold text-bad">
          <span className="relative h-2 w-2 text-bad">
            <span className="pulse-ring relative block h-2 w-2 rounded-full bg-bad" />
          </span>
          {lead.attention}
        </div>
      )}
      {lost && <div className="mt-1.5 rounded-md bg-[#f1f4f8] px-1.5 py-0.5 text-center text-[11px] font-extrabold text-muted">PERDU</div>}
    </div>
    </motion.div>
  );
}

function Profile({ lead, onClose }: { lead: Lead; onClose: () => void }) {
  const { updateLead, moveLead } = useDemo();
  const [task, setTask] = useState("");

  const addTask = () => {
    if (!task.trim()) return;
    updateLead(lead.id, { tasks: [...lead.tasks, { id: `t${Date.now()}`, text: task.trim(), done: false }] });
    setTask("");
  };

  return (
    <motion.aside
      initial={{ x: 480, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 480, opacity: 0 }}
      transition={{ type: "spring", stiffness: 280, damping: 30 }}
      className="thin-scroll absolute bottom-0 right-0 top-0 z-30 flex w-[470px] flex-col overflow-y-auto rounded-[24px] bg-white p-5 shadow-[0_30px_80px_-20px_rgba(7,29,73,.55)] ring-1 ring-[#e3eaf3]"
      data-no-nav
      data-no-nav-keys
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#0b84ff] to-[#073b91] text-[16px] font-extrabold text-white">
            {lead.name
              .replace("Dr ", "")
              .split(" ")
              .map((p) => p[0])
              .slice(0, 2)
              .join("")}
          </div>
          <div>
            <div className="text-[20px] font-extrabold leading-tight text-ink">{lead.name}</div>
            <div className="flex items-center gap-1 text-[13px] font-semibold text-muted">
              <Building2 size={13} /> {lead.company}
            </div>
          </div>
        </div>
        <button onClick={onClose} className="rounded-lg p-1.5 text-muted hover:bg-[#f1f4f8]" aria-label="Fermer la fiche">
          <X size={18} />
        </button>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-[13px]">
        {[
          ["Valeur estimée", formatDH(lead.value)],
          ["Source", lead.source],
          ["Besoin", lead.need],
          ["Téléphone", lead.phone],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-[#f6f9fd] px-3 py-2">
            <div className="text-[11px] font-bold uppercase tracking-wide text-muted">{k}</div>
            <div className="font-extrabold text-ink">{v}</div>
          </div>
        ))}
      </div>

      <div className="mt-3">
        <div className="text-[12px] font-extrabold uppercase tracking-wider text-muted">Étape du pipeline</div>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {STAGES.map((s) => (
            <button
              key={s.id}
              onClick={() => moveLead(lead.id, s.id)}
              className={`rounded-full px-2.5 py-1 text-[12px] font-extrabold transition ${
                lead.stage === s.id ? "bg-brand text-white" : "bg-sky text-deep hover:bg-[#cfe6ff]"
              }`}
            >
              {s.short}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <div className="text-[12px] font-extrabold uppercase tracking-wider text-muted">Historique des échanges</div>
        <div className="mt-2 space-y-2 border-l-2 border-sky pl-3">
          {lead.history.map((h, i) => (
            <div key={i} className="relative">
              <span className="absolute -left-[22px] top-0.5 grid h-5 w-5 place-items-center rounded-full bg-brand text-white">{H_ICON[h.type]}</span>
              <div className="text-[11.5px] font-bold text-muted">{h.when}</div>
              <div className="text-[13.5px] font-semibold text-ink">{h.text}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <div className="text-[12px] font-extrabold uppercase tracking-wider text-muted">Tâches de suivi</div>
        <div className="mt-2 space-y-1.5">
          {lead.tasks.length === 0 && <div className="text-[13px] font-semibold text-[#9aa8bc]">Aucune tâche planifiée.</div>}
          {lead.tasks.map((t) => (
            <button
              key={t.id}
              onClick={() => updateLead(lead.id, { tasks: lead.tasks.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)) })}
              className="flex w-full items-center gap-2 rounded-lg bg-[#f6f9fd] px-2.5 py-1.5 text-left text-[13.5px] font-semibold"
            >
              <span className={`grid h-5 w-5 place-items-center rounded-md ${t.done ? "bg-good text-white" : "bg-white ring-1 ring-[#cbd6e4]"}`}>
                {t.done && <Check size={13} strokeWidth={3} />}
              </span>
              <span className={t.done ? "text-muted line-through" : "text-ink"}>{t.text}</span>
            </button>
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Ex. : Relancer jeudi par WhatsApp"
            className="h-9 flex-1 rounded-lg bg-white px-3 text-[13.5px] font-semibold outline-none ring-1 ring-[#dbe5f0] focus:ring-2 focus:ring-brand"
          />
          <button onClick={addTask} className="flex items-center gap-1 rounded-lg bg-brand px-3 text-[13px] font-extrabold text-white">
            <Plus size={14} /> Ajouter
          </button>
        </div>
      </div>

      <div className="mt-auto flex gap-2 pt-4">
        {lead.status === "open" ? (
          <>
            <button
              onClick={() => moveLead(lead.id, "gagne")}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-good py-2.5 text-[14px] font-extrabold text-white"
            >
              <Trophy size={15} /> Marquer gagné
            </button>
            <button
              onClick={() => updateLead(lead.id, { status: "lost", isNew: false })}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-red-50 py-2.5 text-[14px] font-extrabold text-bad ring-1 ring-red-200"
            >
              <XCircle size={15} /> Marquer perdu
            </button>
          </>
        ) : (
          <button
            onClick={() => updateLead(lead.id, { status: "open", stage: lead.stage === "gagne" ? "negociation" : lead.stage })}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-sky py-2.5 text-[14px] font-extrabold text-brand"
          >
            <RotateCcw size={15} /> Rouvrir l’opportunité ({lead.status === "won" ? "gagnée" : "perdue"})
          </button>
        )}
      </div>
    </motion.aside>
  );
}

export default function CRMPipelineDemo() {
  const { leads, moveLead } = useDemo();
  const [openId, setOpenId] = useState<string | null>(null);
  const [over, setOver] = useState<StageId | null>(null);
  const open = leads.find((l) => l.id === openId) ?? null;

  const kpi = useMemo(() => {
    const openLeads = leads.filter((l) => l.status === "open");
    return {
      openValue: openLeads.reduce((s, l) => s + l.value, 0),
      openCount: openLeads.length,
      attention: openLeads.filter((l) => l.attention).length,
      won: leads.filter((l) => l.status === "won").reduce((s, l) => s + l.value, 0),
    };
  }, [leads]);

  return (
    <div className="relative flex h-full flex-col" data-no-nav-keys>
      {/* KPIs */}
      <div className="flex items-stretch gap-3">
        <div className="blue-panel flex items-center gap-3 rounded-2xl px-5 py-3 text-white">
          <div>
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-[#bfe0ff]">Opportunités ouvertes</div>
            <div className="text-[30px] font-extrabold leading-tight">
              <CountUp value={kpi.openValue} suffix=" DH" duration={0.7} />
            </div>
          </div>
        </div>
        <div className="glass-strong rounded-2xl px-5 py-3">
          <div className="text-[12px] font-extrabold uppercase tracking-wider text-muted">Leads en cours</div>
          <div className="text-[30px] font-extrabold leading-tight text-ink">
            <CountUp value={kpi.openCount} duration={0.5} />
          </div>
        </div>
        <div className="glass-strong rounded-2xl px-5 py-3">
          <div className="flex items-center gap-1 text-[12px] font-extrabold uppercase tracking-wider text-bad">
            <BellRing size={13} /> À traiter
          </div>
          <div className="text-[30px] font-extrabold leading-tight text-bad">
            <CountUp value={kpi.attention} duration={0.5} />
          </div>
        </div>
        <div className="glass-strong rounded-2xl px-5 py-3">
          <div className="text-[12px] font-extrabold uppercase tracking-wider text-good">Gagné</div>
          <div className="text-[30px] font-extrabold leading-tight text-good">
            <CountUp value={kpi.won} suffix=" DH" duration={0.7} />
          </div>
        </div>
        <div className="glass ml-auto flex items-center gap-3 rounded-2xl px-4 py-2">
          <div className="rounded-xl bg-[#f1f4f8] px-3 py-1.5">
            <div className="text-[11px] font-extrabold uppercase text-muted">Un contact</div>
            <div className="text-[13.5px] font-bold text-muted">Nom + téléphone</div>
          </div>
          <span className="text-[20px] font-extrabold text-brand">≠</span>
          <div className="rounded-xl bg-sky px-3 py-1.5">
            <div className="text-[11px] font-extrabold uppercase text-brand">Une opportunité gérée</div>
            <div className="text-[13.5px] font-bold text-deep">Étape · valeur · historique · prochaine action</div>
          </div>
        </div>
      </div>

      {/* Board */}
      <div className="mt-3 grid min-h-0 flex-1 grid-cols-7 gap-2.5" data-no-nav>
        {STAGES.map((s, si) => {
          const items = leads.filter((l) => l.stage === s.id);
          const sum = items.filter((l) => l.status !== "lost").reduce((a, l) => a + l.value, 0);
          const isOver = over === s.id;
          return (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + si * 0.06 }}
              onDragOver={(e) => {
                e.preventDefault();
                setOver(s.id);
              }}
              onDragLeave={() => setOver((o) => (o === s.id ? null : o))}
              onDrop={(e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData("text/plain");
                if (id) moveLead(id, s.id);
                setOver(null);
              }}
              className={`flex min-h-0 flex-col rounded-2xl p-2 transition ${
                isOver ? "bg-[#d4e9ff] ring-2 ring-brand" : s.id === "gagne" ? "bg-green-50/80" : "bg-white/55"
              }`}
            >
              <div className="px-1 pb-2">
                <div className="flex items-center justify-between">
                  <span className={`text-[13.5px] font-extrabold ${s.id === "gagne" ? "text-good" : "text-ink"}`}>
                    {si + 1}. {s.label}
                  </span>
                  <span className={`rounded-full px-1.5 text-[12px] font-extrabold ${s.id === "gagne" ? "bg-good text-white" : "bg-sky text-brand"}`}>
                    {items.length}
                  </span>
                </div>
                <div className="text-[11.5px] font-bold tabular-nums text-muted">{formatDH(sum)}</div>
              </div>
              <div className="thin-scroll flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-0.5 pb-1 pt-2">
                {items.map((l) => (
                  <LeadCard
                    key={l.id}
                    lead={l}
                    onOpen={() => setOpenId(l.id)}
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", l.id);
                      e.dataTransfer.effectAllowed = "move";
                    }}
                  />
                ))}
                {items.length === 0 && (
                  <div className="grid flex-1 place-items-center rounded-xl border-2 border-dashed border-[#cfdbea] text-[12px] font-bold text-[#a4b1c4]">
                    Déposer ici
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>{open && <Profile key={open.id} lead={open} onClose={() => setOpenId(null)} />}</AnimatePresence>
    </div>
  );
}
