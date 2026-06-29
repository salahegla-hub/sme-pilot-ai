import * as React from "react";
import { cn } from "@/lib/utils";

type SwotKind = "strengths" | "weaknesses" | "opportunities" | "threats";

interface SWOTCardProps {
  kind: SwotKind;
  items: string[];
}

const META: Record<
  SwotKind,
  { title: string; letter: string; bar: string; chip: string; dot: string }
> = {
  strengths: {
    title: "نقاط القوة",
    letter: "S",
    bar: "bg-brand-green",
    chip: "bg-brand-green/10 text-brand-green",
    dot: "bg-brand-green",
  },
  weaknesses: {
    title: "نقاط الضعف",
    letter: "W",
    bar: "bg-destructive",
    chip: "bg-destructive/10 text-destructive",
    dot: "bg-destructive",
  },
  opportunities: {
    title: "الفرص",
    letter: "O",
    bar: "bg-brand-blue",
    chip: "bg-brand-blue/10 text-brand-blue",
    dot: "bg-brand-blue",
  },
  threats: {
    title: "التهديدات",
    letter: "T",
    bar: "bg-amber-500",
    chip: "bg-amber-500/10 text-amber-600",
    dot: "bg-amber-500",
  },
};

export function SWOTCard({ kind, items }: SWOTCardProps) {
  const meta = META[kind];
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-soft">
      <div className={cn("absolute inset-y-0 start-0 w-1.5", meta.bar)} />
      <div className="mb-3 flex items-center gap-3">
        <span
          className={cn(
            "flex size-9 items-center justify-center rounded-lg font-display text-lg font-extrabold",
            meta.chip,
          )}
        >
          {meta.letter}
        </span>
        <h4 className="font-display text-base font-bold text-foreground">
          {meta.title}
        </h4>
      </div>
      <ul className="space-y-2.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-foreground/90">
            <span
              className={cn(
                "mt-1.5 size-1.5 shrink-0 rounded-full",
                meta.dot,
              )}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
