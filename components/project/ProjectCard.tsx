"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Trash2, TrendingUp, ShieldAlert } from "lucide-react";
import type { SavedProject } from "@/types/project";
import { PROJECT_TYPE_LABELS, STAGE_LABELS } from "@/lib/constants";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  project: SavedProject;
  onDelete: (id: string) => void;
}

function scoreTone(value: number, invert = false) {
  const good = invert ? value <= 35 : value >= 70;
  const mid = invert ? value <= 60 : value >= 45;
  if (good) return "text-brand-green";
  if (mid) return "text-brand-cyan";
  return invert ? "text-destructive" : "text-amber-600";
}

export function ProjectCard({ project, onDelete }: ProjectCardProps) {
  const { input, report } = project;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift">
      <div className="absolute inset-x-0 top-0 h-1 bg-brand-gradient" />
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-display text-base font-bold text-foreground">
              {input.name}
            </h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {formatDate(input.createdAt)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onDelete(input.id)}
            className="flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
            aria-label="حذف المشروع"
          >
            <Trash2 className="size-4" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <Badge variant="outline">{PROJECT_TYPE_LABELS[input.projectType]}</Badge>
          <Badge variant="outline">{STAGE_LABELS[input.stage]}</Badge>
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-lg border border-border bg-muted/40 p-3">
          <div className="flex items-center gap-2">
            <TrendingUp className={`size-4 ${scoreTone(report.feasibilityScore)}`} />
            <div>
              <p className="text-[11px] text-muted-foreground">الجدوى</p>
              <p className={`font-display text-lg font-bold ${scoreTone(report.feasibilityScore)}`}>
                {report.feasibilityScore}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ShieldAlert className={`size-4 ${scoreTone(report.riskScore, true)}`} />
            <div>
              <p className="text-[11px] text-muted-foreground">المخاطر</p>
              <p className={`font-display text-lg font-bold ${scoreTone(report.riskScore, true)}`}>
                {report.riskScore}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">صافي الربح الشهري</span>
          <span className="font-semibold text-foreground">
            {formatCurrency(report.monthlyProfit, input.currency)}
          </span>
        </div>
      </div>

      <Link
        href={`/report?id=${input.id}`}
        className="mt-auto flex items-center justify-between border-t border-border px-5 py-3 text-sm font-semibold text-brand-blue transition-colors hover:bg-brand-blue/5"
      >
        فتح التقرير
        <ArrowLeft className="size-4" />
      </Link>
    </div>
  );
}
