import * as React from "react";
import type { TimelineItem } from "@/types/project";

interface TimelineProps {
  items: TimelineItem[];
  accent?: "blue" | "cyan";
}

export function Timeline({ items, accent = "blue" }: TimelineProps) {
  const dotColor = accent === "cyan" ? "bg-brand-cyan" : "bg-brand-blue";
  const lineColor =
    accent === "cyan" ? "bg-brand-cyan/25" : "bg-brand-blue/25";
  const numColor =
    accent === "cyan"
      ? "bg-brand-cyan/10 text-brand-cyan"
      : "bg-brand-blue/10 text-brand-blue";

  return (
    <ol className="relative space-y-5">
      {items.map((item, i) => (
        <li key={i} className="relative ps-10">
          {/* الخط الرابط */}
          {i < items.length - 1 && (
            <span
              className={`absolute start-[15px] top-9 h-[calc(100%+4px)] w-0.5 ${lineColor}`}
              aria-hidden
            />
          )}
          {/* رقم الخطوة */}
          <span
            className={`absolute start-0 top-0 flex size-8 items-center justify-center rounded-full font-display text-sm font-bold ${numColor}`}
          >
            {i + 1}
          </span>
          <div className="rounded-lg border border-border bg-card/60 p-4">
            <div className="mb-1 flex items-center gap-2">
              <span className={`size-2 rounded-full ${dotColor}`} />
              <h5 className="font-semibold text-foreground">{item.title}</h5>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
