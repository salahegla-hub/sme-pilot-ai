"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  FolderKanban,
  Gauge,
  ShieldAlert,
  CircleDollarSign,
  Plus,
  FolderPlus,
  GitCompareArrows,
  Clock3,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button, buttonVariants } from "@/components/ui/button";
import { ProjectCard } from "@/components/project/ProjectCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { useToast } from "@/components/shared/Toaster";
import { useProjectsStore } from "@/lib/store";
import { formatNumber, cn } from "@/lib/utils";

interface StatDef {
  icon: React.ElementType;
  label: string;
  value: string;
  tone: "blue" | "cyan" | "amber" | "green";
}

const TONE_CLASSES: Record<StatDef["tone"], string> = {
  blue: "bg-blue-50 text-brand-blue",
  cyan: "bg-cyan-50 text-cyan-600",
  amber: "bg-amber-50 text-amber-600",
  green: "bg-emerald-50 text-emerald-600",
};

export default function DashboardPage() {
  const hydrate = useProjectsStore((s) => s.hydrate);
  const hydrated = useProjectsStore((s) => s.hydrated);
  const projects = useProjectsStore((s) => s.projects);
  const deleteProject = useProjectsStore((s) => s.deleteProject);
  const toast = useToast();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    hydrate();
    setMounted(true);
  }, [hydrate]);

  // ترتيب المشاريع من الأحدث إلى الأقدم
  const sorted = useMemo(
    () =>
      [...projects].sort(
        (a, b) =>
          new Date(b.input.createdAt).getTime() - new Date(a.input.createdAt).getTime()
      ),
    [projects]
  );

  const stats = useMemo<StatDef[]>(() => {
    const count = projects.length;
    const avgFeas =
      count === 0
        ? 0
        : Math.round(
            projects.reduce((sum, p) => sum + p.report.feasibilityScore, 0) / count
          );
    const avgRisk =
      count === 0
        ? 0
        : Math.round(projects.reduce((sum, p) => sum + p.report.riskScore, 0) / count);
    const profitable = projects.filter((p) => p.report.isProfitable).length;

    return [
      {
        icon: FolderKanban,
        label: "عدد المشاريع",
        value: formatNumber(count),
        tone: "blue",
      },
      {
        icon: Gauge,
        label: "متوسط درجة الجدوى",
        value: count ? `${formatNumber(avgFeas)}/100` : "—",
        tone: "cyan",
      },
      {
        icon: ShieldAlert,
        label: "متوسط درجة المخاطر",
        value: count ? `${formatNumber(avgRisk)}/100` : "—",
        tone: "amber",
      },
      {
        icon: CircleDollarSign,
        label: "مشاريع مربحة",
        value: count ? `${formatNumber(profitable)} من ${formatNumber(count)}` : "—",
        tone: "green",
      },
    ];
  }, [projects]);

  const showEmpty = mounted && hydrated && projects.length === 0;
  const showGrid = mounted && projects.length > 0;

  const handleDelete = (id: string) => {
    deleteProject(id);
    toast("تم حذف المشروع.", "info");
  };

  return (
    <AppShell
      title="لوحة التحكم"
      description="نظرة عامة على مشاريعك المحفوظة ومؤشّراتها."
    >
      <div className="space-y-8">
        {/* الإحصاءات */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft"
            >
              <div className="flex items-center justify-between">
                <span className={cn("grid h-11 w-11 place-items-center rounded-xl", TONE_CLASSES[s.tone])}>
                  <s.icon className="h-5 w-5" />
                </span>
              </div>
              <p className="mt-4 text-2xl font-bold text-brand-slate tabular-nums">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>

        {/* شريط إجراءات */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-brand-slate">
            <Clock3 className="h-4 w-4 text-slate-400" />
            المشاريع المحفوظة
          </div>
          <div className="flex items-center gap-2">
            {projects.length >= 2 && (
              <Link
                href="/compare"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              >
                <GitCompareArrows className="h-4 w-4" />
                مقارنة
              </Link>
            )}
            <Link
              href="/new-project"
              className={cn(buttonVariants({ variant: "brand", size: "sm" }))}
            >
              <Plus className="h-4 w-4" />
              مشروع جديد
            </Link>
          </div>
        </div>

        {/* الحالة الفارغة */}
        {showEmpty && (
          <EmptyState
            icon={FolderPlus}
            title="لا توجد مشاريع بعد"
            description="ابدأ بإنشاء أول مشروع لك، وسيظهر هنا مع درجاته ومؤشّراته فور إنشائه."
            actionLabel="إنشاء مشروعك الأول"
            actionHref="/new-project"
          />
        )}

        {/* شبكة المشاريع */}
        {showGrid && (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {sorted.map((project) => (
              <ProjectCard
                key={project.input.id}
                project={project}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {/* حالة التحميل قبل الـ hydrate */}
        {!hydrated && !mounted && (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-44 animate-pulse rounded-2xl border border-slate-200/70 bg-white"
              />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
