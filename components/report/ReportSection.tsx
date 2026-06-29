import * as React from "react";
import { cn } from "@/lib/utils";

interface ReportSectionProps {
  icon: React.ElementType;
  title: string;
  subtitle?: string;
  eyebrow?: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function ReportSection({
  icon: Icon,
  title,
  subtitle,
  eyebrow,
  children,
  className,
  id,
}: ReportSectionProps) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24", className)}
    >
      <div className="mb-5 flex items-start gap-3.5">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-lift">
          <Icon className="size-5" />
        </span>
        <div className="pt-0.5">
          {eyebrow && (
            <span className="mb-0.5 block text-xs font-bold uppercase tracking-wider text-brand-cyan">
              {eyebrow}
            </span>
          )}
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </div>
      {children}
    </section>
  );
}
