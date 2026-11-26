"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { INITIAL_LEADS, type Lead, type StageId } from "./leads";

/* ------------------------------------------------------------------ */
/* Slide-level context: step (progressive reveal) for the active slide */
/* ------------------------------------------------------------------ */

type SlideCtx = {
  /** 1-based position of the slide in the deck (computed, never hardcoded) */
  number: number;
  /** 1-based position of a slide by its key */
  numberOf: (key: string) => number;
  /** navigate to a slide by its key */
  goToKey: (key: string) => void;
  step: number;
  steps: number;
  revealMode: boolean;
  active: boolean;
  setStep: (n: number) => void;
};

export const SlideContext = createContext<SlideCtx>({
  number: 1,
  numberOf: () => 1,
  goToKey: () => {},
  step: 99,
  steps: 0,
  revealMode: false,
  active: true,
  setStep: () => {},
});

export const useSlide = () => useContext(SlideContext);

/** true when step `n` should be visible */
export const useStepVisible = (n: number) => {
  const { step } = useSlide();
  return step >= n;
};

/* ------------------------------------------------------------------ */
/* Demo context: shared state between interactive demonstrations       */
/* ------------------------------------------------------------------ */

type DemoCtx = {
  leads: Lead[];
  addLead: (lead: Omit<Lead, "id">) => string;
  updateLead: (id: string, patch: Partial<Lead>) => void;
  moveLead: (id: string, stage: StageId) => void;
  resetDemos: () => void;
  demoVersion: number;
  lastCreatedId: string | null;
};

const DemoContext = createContext<DemoCtx | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [demoVersion, setDemoVersion] = useState(0);
  const [lastCreatedId, setLastCreatedId] = useState<string | null>(null);

  const addLead = useCallback((lead: Omit<Lead, "id">) => {
    const id = `new-${Date.now()}`;
    setLeads((prev) => [{ ...lead, id }, ...prev.map((l) => ({ ...l, isNew: false }))]);
    setLastCreatedId(id);
    return id;
  }, []);

  const updateLead = useCallback((id: string, patch: Partial<Lead>) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }, []);

  const moveLead = useCallback((id: string, stage: StageId) => {
    setLeads((prev) =>
      prev.map((l) =>
        l.id === id
          ? {
              ...l,
              stage,
              status: stage === "gagne" ? "won" : l.status === "won" ? "open" : l.status,
              isNew: false,
              attention: stage === l.stage ? l.attention : undefined,
              lastContact: stage === l.stage ? l.lastContact : "Aujourd’hui",
            }
          : l,
      ),
    );
  }, []);

  const resetDemos = useCallback(() => {
    setLeads(INITIAL_LEADS);
    setLastCreatedId(null);
    setDemoVersion((v) => v + 1);
  }, []);

  const value = useMemo(
    () => ({ leads, addLead, updateLead, moveLead, resetDemos, demoVersion, lastCreatedId }),
    [leads, addLead, updateLead, moveLead, resetDemos, demoVersion, lastCreatedId],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export const useDemo = () => {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used inside DemoProvider");
  return ctx;
};
