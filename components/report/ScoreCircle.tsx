"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ScoreCircleProps {
  /** القيمة من 0 إلى 100 */
  value: number;
  label: string;
  /** كلما زادت القيمة كان أفضل (الجدوى) أم أسوأ (المخاطر)؟ */
  invert?: boolean;
  size?: number;
  className?: string;
}

/** لون المؤشر حسب القيمة واتجاه التفسير */
function toneFor(value: number, invert: boolean): string {
  const good = invert ? value <= 35 : value >= 70;
  const mid = invert ? value <= 60 : value >= 45;
  if (good) return "#10B981"; // أخضر
  if (mid) return "#06B6D4"; // سماوي
  return invert ? "#EF4444" : "#F59E0B"; // أحمر للمخاطر العالية، كهرماني للجدوى المنخفضة
}

export function ScoreCircle({
  value,
  label,
  invert = false,
  size = 168,
  className,
}: ScoreCircleProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const [display, setDisplay] = React.useState(0);
  const stroke = 12;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const color = toneFor(clamped, invert);

  // عدّ تصاعدي يحترم تفضيل تقليل الحركة
  React.useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(clamped);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 900;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * clamped));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [clamped]);

  const offset = circumference - (display / 100) * circumference;

  return (
    <div
      className={cn("flex flex-col items-center", className)}
      style={{ width: size }}
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 0.1s linear" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="font-display text-4xl font-extrabold leading-none"
            style={{ color }}
          >
            {display}
          </span>
          <span className="mt-1 text-xs font-medium text-muted-foreground">
            من 100
          </span>
        </div>
      </div>
      <span className="mt-3 text-sm font-semibold text-foreground">
        {label}
      </span>
    </div>
  );
}
