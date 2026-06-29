import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepperProps {
  steps: { title: string }[];
  current: number; // مفهرس من 0
}

export function Stepper({ steps, current }: StepperProps) {
  return (
    <div className="w-full">
      {/* نسخة سطح المكتب: أفقية كاملة */}
      <ol className="hidden items-center sm:flex">
        {steps.map((step, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={i} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-2">
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full border-2 font-display text-sm font-bold transition-all",
                    done && "border-brand-green bg-brand-green text-white",
                    active &&
                      "border-brand-blue bg-brand-blue text-white shadow-lift",
                    !done && !active &&
                      "border-border bg-card text-muted-foreground",
                  )}
                >
                  {done ? <Check className="size-5" strokeWidth={3} /> : i + 1}
                </span>
                <span
                  className={cn(
                    "max-w-[110px] text-center text-xs font-semibold leading-tight",
                    active ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {step.title}
                </span>
              </div>
              {i < steps.length - 1 && (
                <span
                  className={cn(
                    "mx-2 mb-6 h-0.5 flex-1 rounded-full transition-colors",
                    i < current ? "bg-brand-green" : "bg-border",
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>

      {/* نسخة الموبايل: شريط تقدّم + عنوان الخطوة */}
      <div className="sm:hidden">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-bold text-foreground">
            {steps[current]?.title}
          </span>
          <span className="text-xs font-medium text-muted-foreground">
            {current + 1} / {steps.length}
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full bg-brand-gradient transition-all duration-300"
            style={{ width: `${((current + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
