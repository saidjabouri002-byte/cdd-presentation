"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SLIDES } from "@/slides";
import { DemoProvider, SlideContext, useDemo } from "@/lib/store";
import SlideContainer from "./SlideContainer";
import SlideNavigation from "./SlideNavigation";
import PresentationProgress from "./PresentationProgress";
import SlideOverview from "./SlideOverview";
import PresenterToolbar from "./PresenterToolbar";
import NotesPanel from "./NotesPanel";

const TOTAL = SLIDES.length;
const FULL = 99;

const isFormTarget = (el: EventTarget | null) => {
  if (!(el instanceof HTMLElement)) return false;
  const tag = el.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    el.isContentEditable ||
    !!el.closest("[data-no-nav-keys]")
  );
};

const inNoNavZone = (el: EventTarget | null) =>
  el instanceof Element && (!!el.closest("[data-no-nav]") || isFormTarget(el));

function readHashIndex() {
  if (typeof window === "undefined") return 0;
  const m = window.location.hash.match(/(\d+)/);
  if (!m) return 0;
  const n = parseInt(m[1], 10);
  return Number.isFinite(n) ? Math.min(Math.max(n - 1, 0), TOTAL - 1) : 0;
}

function Engine() {
  const { resetDemos } = useDemo();
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [revealMode, setRevealMode] = useState(false);
  const [step, setStep] = useState(FULL);
  const [replay, setReplay] = useState(0);
  const [overview, setOverview] = useState(false);
  const [notes, setNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const slide = SLIDES[index];

  // ---- navigation primitives -------------------------------------------
  const goTo = useCallback(
    (i: number, opts?: { fullReveal?: boolean }) => {
      const target = Math.min(Math.max(i, 0), TOTAL - 1);
      setIndex((cur) => {
        if (cur === target) return cur;
        setDir(target > cur ? 1 : -1);
        return target;
      });
      setStep(revealMode && !opts?.fullReveal ? 0 : FULL);
    },
    [revealMode],
  );

  const next = useCallback(() => {
    const steps = SLIDES[index].steps;
    if (revealMode && step < steps) {
      setStep((s) => Math.min(s + 1, steps));
      return;
    }
    if (index < TOTAL - 1) goTo(index + 1);
  }, [index, revealMode, step, goTo]);

  const prev = useCallback(() => {
    if (revealMode && step > 0 && step !== FULL) {
      setStep((s) => s - 1);
      return;
    }
    if (index > 0) goTo(index - 1, { fullReveal: true });
  }, [index, revealMode, step, goTo]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const replayAnimations = useCallback(() => {
    setStep(revealMode ? 0 : FULL);
    setReplay((r) => r + 1);
  }, [revealMode]);

  const toggleReveal = useCallback(() => {
    setRevealMode((m) => {
      const nextMode = !m;
      setStep(nextMode ? 0 : FULL);
      setReplay((r) => r + 1);
      return nextMode;
    });
  }, []);

  const doReset = useCallback(() => {
    resetDemos();
    setReplay((r) => r + 1);
  }, [resetDemos]);

  // ---- hash sync ----------------------------------------------------------
  useEffect(() => {
    setMounted(true);
    const i = readHashIndex();
    if (i) setIndex(i);
    const onHash = () => {
      const h = readHashIndex();
      setStep(FULL);
      setIndex((cur) => {
        if (h !== cur) setDir(h > cur ? 1 : -1);
        return h;
      });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const h = `#${String(index + 1).padStart(2, "0")}`;
    if (window.location.hash !== h) window.history.replaceState(null, "", h);
  }, [index, mounted]);

  useEffect(() => {
    const onFs = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  // ---- input handlers (refs keep listeners stable) ----------------------
  const api = useRef({ next, prev, goTo, toggleFullscreen, replayAnimations, toggleReveal, overview, notes });
  api.current = { next, prev, goTo, toggleFullscreen, replayAnimations, toggleReveal, overview, notes };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const a = api.current;
      if (e.key === "Escape") {
        if (a.overview) return setOverview(false);
        if (a.notes) return setNotes(false);
        if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
        return;
      }
      if (isFormTarget(e.target)) return;
      if (a.overview) {
        return;
      }
      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
        case " ":
        case "Enter":
          if (e.key === "Enter" && e.target instanceof HTMLButtonElement) return;
          if (e.key === " " && e.target instanceof HTMLButtonElement) e.preventDefault();
          e.preventDefault();
          a.next();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          e.preventDefault();
          a.prev();
          break;
        case "Home":
          e.preventDefault();
          a.goTo(0, { fullReveal: true });
          break;
        case "End":
          e.preventDefault();
          a.goTo(TOTAL - 1, { fullReveal: true });
          break;
        case "f":
        case "F":
          a.toggleFullscreen();
          break;
        case "o":
        case "O":
        case "g":
        case "G":
          setOverview((o) => !o);
          break;
        case "n":
        case "N":
          setNotes((n) => !n);
          break;
        case "r":
        case "R":
          a.replayAnimations();
          break;
        case "p":
        case "P":
          a.toggleReveal();
          break;
      }
    };

    // Wheel: one navigation per gesture (trackpad inertia is swallowed).
    let lockUntil = 0;
    let last = 0;
    let accum = 0;
    const onWheel = (e: WheelEvent) => {
      if (api.current.overview) return;
      if (inNoNavZone(e.target)) return;
      e.preventDefault();
      const now = performance.now();
      const gap = now - last;
      last = now;
      if (now < lockUntil) {
        if (gap < 160) lockUntil = now + 160;
        return;
      }
      if (gap > 220) accum = 0;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      accum += delta;
      if (Math.abs(accum) > 35) {
        if (accum > 0) api.current.next();
        else api.current.prev();
        accum = 0;
        lockUntil = now + 750;
      }
    };

    let sx = 0;
    let sy = 0;
    let st = 0;
    let tracking = false;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1 || inNoNavZone(e.target) || api.current.overview) {
        tracking = false;
        return;
      }
      tracking = true;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      st = performance.now();
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!tracking) return;
      tracking = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - sx;
      const dy = t.clientY - sy;
      if (performance.now() - st > 900) return;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 55) return;
      const forward = Math.abs(dy) > Math.abs(dx) ? dy < 0 : dx < 0;
      if (forward) api.current.next();
      else api.current.prev();
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  const SlideComponent = slide.Component;
  const effectiveStep = revealMode ? step : FULL;

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#e9f1fa]">
      <SlideContainer>
        <AnimatePresence initial={false} custom={dir}>
          <motion.section
            key={`${index}-${replay}`}
            custom={dir}
            className="slide-bg absolute inset-0 overflow-hidden"
            initial={{ opacity: 0, y: dir * 36, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: dir * -36, scale: 0.99 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            aria-roledescription="slide"
            aria-label={`Slide ${index + 1} sur ${TOTAL} : ${slide.title}`}
          >
            <SlideContext.Provider
              value={{
                number: index + 1,
                numberOf: (key) => SLIDES.findIndex((s) => s.key === key) + 1,
                goToKey: (key) => goTo(SLIDES.findIndex((s) => s.key === key), { fullReveal: true }),
                step: effectiveStep,
                steps: slide.steps,
                revealMode,
                active: true,
                setStep,
              }}
            >
              <SlideComponent />
            </SlideContext.Provider>
          </motion.section>
        </AnimatePresence>
      </SlideContainer>

      <PresentationProgress index={index} total={TOTAL} step={effectiveStep} steps={slide.steps} revealMode={revealMode} />
      <SlideNavigation index={index} total={TOTAL} onPrev={prev} onNext={next} />
      <PresenterToolbar
        isFullscreen={isFullscreen}
        revealMode={revealMode}
        notesOpen={notes}
        onFullscreen={toggleFullscreen}
        onPrev={prev}
        onNext={next}
        onOverview={() => setOverview(true)}
        onReplay={replayAnimations}
        onReset={doReset}
        onToggleReveal={toggleReveal}
        onToggleNotes={() => setNotes((n) => !n)}
        stepInfo={revealMode ? `${Math.min(step, slide.steps)}/${slide.steps}` : null}
      />
      <NotesPanel open={notes} index={index} onClose={() => setNotes(false)} />
      <SlideOverview
        open={overview}
        current={index}
        onClose={() => setOverview(false)}
        onSelect={(i) => {
          goTo(i, { fullReveal: !revealMode });
          setOverview(false);
        }}
      />
      <RotateHint />
    </div>
  );
}

function RotateHint() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const check = () => setShow(window.innerWidth < 700 && window.innerHeight > window.innerWidth);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  if (!show) return null;
  return (
    <button
      onClick={() => setShow(false)}
      className="fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-full bg-navy px-4 py-2 text-[13px] font-semibold text-white shadow-lg"
    >
      Tournez votre appareil pour une meilleure lecture ✕
    </button>
  );
}

export default function PresentationEngine() {
  return (
    <MotionConfig reducedMotion="user">
      <DemoProvider>
        <Engine />
      </DemoProvider>
    </MotionConfig>
  );
}
