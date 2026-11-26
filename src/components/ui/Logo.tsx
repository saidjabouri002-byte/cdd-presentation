import Image from "next/image";

export function CddLogo({ height = 32, className = "" }: { height?: number; className?: string }) {
  const width = Math.round((height * 641) / 177);
  return (
    <Image
      src="/images/cdd-logo.webp"
      alt="Club des Dirigeants"
      width={width}
      height={height}
      priority
      className={`select-none mix-blend-multiply ${className}`}
      draggable={false}
    />
  );
}

/** The CDD burst symbol (SVG trace of the logo mark, used as small icon only). */
export function CddMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  const rays = Array.from({ length: 16 });
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" className={className} aria-hidden>
      <defs>
        <linearGradient id="cddg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3aa0ff" />
          <stop offset="1" stopColor="#0060d6" />
        </linearGradient>
      </defs>
      {rays.map((_, i) => (
        <rect
          key={i}
          x={14}
          y={-4}
          width={i % 2 ? 26 : 34}
          height={8}
          rx={1}
          fill="url(#cddg)"
          transform={`rotate(${i * 22.5})`}
        />
      ))}
    </svg>
  );
}

export function ClickNowLogo({ height = 32, className = "" }: { height?: number; className?: string }) {
  const width = Math.round((height * 828) / 274);
  return (
    <Image
      src="/images/clicknow-academy.webp"
      alt="ClickNow Academy"
      width={width}
      height={height}
      priority
      className={`select-none ${className}`}
      draggable={false}
    />
  );
}
