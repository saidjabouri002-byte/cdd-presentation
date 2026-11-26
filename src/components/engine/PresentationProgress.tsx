"use client";

export default function PresentationProgress({
  index,
  total,
  step,
  steps,
  revealMode,
}: {
  index: number;
  total: number;
  step: number;
  steps: number;
  revealMode: boolean;
}) {
  const within = revealMode && steps > 0 ? Math.min(step, steps) / steps : 1;
  const pct = ((index + (revealMode ? within : 1)) / total) * 100;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[4px] bg-[#0078e8]/10">
      <div
        className="h-full rounded-r-full bg-gradient-to-r from-[#3aa0ff] to-[#0078e8] transition-[width] duration-500 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
