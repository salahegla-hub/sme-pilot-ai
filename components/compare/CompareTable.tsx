"use client";

import * as React from "react";
import { X } from "lucide-react";
import type { SavedProject } from "@/types/project";
import {
  formatCurrency,
  formatMonths,
  formatNumber,
} from "@/lib/utils";
import { STAGE_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface CompareTableProps {
  projects: SavedProject[];
  onRemove: (id: string) => void;
}

type RowKind = "score-up" | "score-down" | "currency" | "number" | "months" | "text";

interface Row {
  label: string;
  kind: RowKind;
  get: (p: SavedProject) => number | string;
}

const ROWS: Row[] = [
  {
    label: "درجة الجدوى",
    kind: "score-up",
    get: (p) => p.report.feasibilityScore,
  },
  {
    label: "الربحية (صافي شهري)",
    kind: "currency",
    get: (p) => p.report.monthlyProfit,
  },
  {
    label: "درجة المخاطر",
    kind: "score-down",
    get: (p) => p.report.riskScore,
  },
  {
    label: "رأس المال المطلوب",
    kind: "currency",
    get: (p) => p.report.requiredCapital,
  },
  {
    label: "مدة استرداد رأس المال",
    kind: "months",
    get: (p) => p.report.paybackPeriodMonths,
  },
  {
    label: "سهولة التنفيذ",
    kind: "text",
    get: (p) => STAGE_LABELS[p.input.stage],
  },
];

/** يحدّد الفهرس الأفضل في صف رقمي */
function bestIndex(values: number[], higherIsBetter: boolean): number {
  let best = -1;
  let bestVal = higherIsBetter ? -Infinity : Infinity;
  values.forEach((v, i) => {
    if (!isFinite(v)) return;
    if (higherIsBetter ? v > bestVal : v < bestVal) {
      bestVal = v;
      best = i;
    }
  });
  return best;
}

function formatCell(row: Row, p: SavedProject): string {
  const raw = row.get(p);
  if (typeof raw === "string") return raw;
  switch (row.kind) {
    case "currency":
      return formatCurrency(raw, p.input.currency);
    case "months":
      return formatMonths(raw);
    case "number":
      return formatNumber(raw);
    default:
      return formatNumber(raw);
  }
}

export function CompareTable({ projects, onRemove }: CompareTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-soft">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/40">
            <th className="p-4 text-start font-semibold text-muted-foreground">
              المعيار
            </th>
            {projects.map((p) => (
              <th key={p.input.id} className="p-4 text-start">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display font-bold text-foreground">
                    {p.input.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemove(p.input.id)}
                    className="text-muted-foreground transition-colors hover:text-destructive"
                    aria-label="إزالة من المقارنة"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => {
            const numericValues = projects.map((p) => {
              const v = row.get(p);
              return typeof v === "number" ? v : NaN;
            });
            const isScored =
              row.kind === "score-up" ||
              row.kind === "score-down" ||
              row.kind === "currency" ||
              row.kind === "months";
            const higherIsBetter =
              row.kind === "score-up" || row.kind === "currency";
            const best =
              isScored && projects.length > 1
                ? bestIndex(numericValues, higherIsBetter)
                : -1;

            return (
              <tr
                key={row.label}
                className="border-b border-border last:border-0"
              >
                <td className="p-4 font-medium text-muted-foreground">
                  {row.label}
                </td>
                {projects.map((p, i) => (
                  <td key={p.input.id} className="p-4">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 font-semibold",
                        best === i
                          ? "text-brand-green"
                          : "text-foreground",
                      )}
                    >
                      {formatCell(row, p)}
                      {best === i && (
                        <span className="rounded-full bg-brand-green/10 px-2 py-0.5 text-[10px] font-bold text-brand-green">
                          الأفضل
                        </span>
                      )}
                    </span>
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
