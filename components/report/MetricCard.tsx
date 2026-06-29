import * as React from "react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
  hint?: string;
  tone?: "blue" | "cyan" | "green" | "red" | "neutral";
  className?: string;
}

const TONE_STYLES: Record<
  NonNullable<MetricCardProps["tone"]>,
  { ring: string; iconBg: string; iconText: string }
> = {
  blue: {
    ring: "hover:border-brand-blue/40",
    iconBg: "bg-brand-blue/10",
    iconText: "text-brand-blue",
  },
  cyan: {
    ring: "hover:border-brand-cyan/40",
    iconBg: "bg-brand-cyan/10",
    iconText: "text-brand-cyan",
  },
  green: {
    ring: "hover:border-brand-green/40",
    iconBg: "bg-brand-green/10",
    iconText: "text-brand-green",
  },
  red: {
    ring: "hover:border-destructive/40",
    iconBg: "bg-destructive/10",
    iconText: "text-destructive",
  },
  neutral: {
    ring: "hover:border-border",
    iconBg: "bg-muted",
    iconText: "text-muted-foreground",
  },
};

export function MetricCard({
  icon: Icon,
  label,
  value,
  hint,
  tone = "blue",
  className,
}: MetricCardProps) {
  const styles = TONE_STYLES[tone];
  return (
    <div
      className={cn(
        "group rounded-xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift",
        styles.ring,
        className,
      )}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">
          {label}
        </span>
        <span
          className={cn(
            "flex size-9 items-center justify-center rounded-lg",
            styles.iconBg,
            styles.iconText,
          )}
        >
          <Icon className="size-5" />
        </span>
      </div>
      <p className="font-display text-2xl font-bold text-foreground">
        {value}
      </p>
      {hint && (
        <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      )}
    </div>
  );
}
