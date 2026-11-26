"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { formatNumber } from "@/lib/leads";

/** Count-up number that animates from its previous value to the new one. */
export function CountUp({
  value,
  duration = 1.1,
  decimals = 0,
  suffix = "",
  prefix = "",
  className,
}: {
  value: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);
  const from = useRef(reduce ? value : 0);

  useEffect(() => {
    if (reduce) {
      setDisplay(value);
      from.current = value;
      return;
    }
    const controls = animate(from.current, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    });
    from.current = value;
    return () => controls.stop();
  }, [value, duration, reduce]);

  const text =
    decimals > 0
      ? display.toFixed(decimals).replace(".", ",")
      : formatNumber(display);
  return (
    <span className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {prefix}
      {text}
      {suffix}
    </span>
  );
}

export default function AnimatedKPI({
  label,
  value,
  suffix,
  icon,
  tone = "blue",
  hint,
}: {
  label: string;
  value: number;
  suffix?: string;
  icon?: React.ReactNode;
  tone?: "blue" | "green" | "navy" | "red";
  hint?: string;
}) {
  const toneCls =
    tone === "green"
      ? "text-good bg-green-50"
      : tone === "navy"
        ? "text-white bg-navy"
        : tone === "red"
          ? "text-bad bg-red-50"
          : "text-brand bg-sky";
  return (
    <div className="glass-strong rounded-2xl px-4 py-3">
      <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wide text-muted">
        {icon && <span className={`grid h-7 w-7 place-items-center rounded-lg ${toneCls}`}>{icon}</span>}
        {label}
      </div>
      <div className="mt-1 text-[30px] font-extrabold leading-tight text-ink">
        <CountUp value={value} suffix={suffix} />
      </div>
      {hint && <div className="text-[12px] font-medium text-muted">{hint}</div>}
    </div>
  );
}
