"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  GitCompareArrows,
  FolderPlus,
  Check,
  Info,
  Plus,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CompareTable } from "@/components/compare/CompareTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { useProjectsStore } from "@/lib/store";
import { PROJECT_TYPE_LABELS } from "@/lib/constants";
import { formatNumber, cn } from "@/lib/utils";

const MAX_SELECT = 3;

export default function ComparePage() {
  const hydrate = useProjectsStore((s) => s.hydrate);
  const hydrated = useProjectsStore((s) => s.hydrated);
  const projects = useProjectsStore((s) => s.projects);

  const [mounted, setMounted] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [autoApplied, setAutoApplied] = useState(false);

  useEffect(() => {
    hydrate();
    setMounted(true);
  }, [hydrate]);

  const sorted = useMemo(
    () =>
      [...projects].sort(
        (a, b) =>
          new Date(b.input.createdAt).getTime() - new Date(a.input.createdAt).getTime()
      ),
    [projects]
  );

  // اختيار أحدث مشروعين تلقائيًا عند أول تحميل لعرض المقارنة مباشرة
  useEffect(() => {
    if (autoApplied || !hydrated) return;
    if (sorted.length >= 2) {
      setSelectedIds(sorted.slice(0, 2).map((p) => p.input.id));
    }
    setAutoApplied(true);
  }, [autoApplied, hydrated, sorted]);

  const toggle = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= MAX_SELECT) return prev;
      return [...prev, id];
    });
  };

  const selectedProjects = useMemo(
    () =>
      selectedIds
        .map((id) => projects.find((p) => p.input.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [selectedIds, projects]
  );

  const notEnough = mounted && hydrated && projects.length < 2;

  return (
    <AppShell
      title="مقارنة المشاريع"
      description="اختر مشروعين إلى ثلاثة لمقارنتها جنبًا إلى جنب عبر أهم المؤشّرات."
    >
      <div className="space-y-8">
        {notEnough ? (
          <EmptyState
            icon={FolderPlus}
            title="تحتاج إلى مشروعين على الأقل"
            description="أنشئ مشروعين أو أكثر لتتمكّن من مقارنتهما. كل مشروع تحفظه سيصبح متاحًا هنا."
            actionLabel="إنشاء مشروع جديد"
            actionHref="/new-project"
          />
        ) : (
          <>
            {/* أداة الاختيار */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-brand-slate">
                    اختر المشاريع للمقارنة
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    يمكنك اختيار حتى {formatNumber(MAX_SELECT)} مشاريع.
                  </p>
                </div>
                <Badge variant={selectedIds.length >= 2 ? "green" : "amber"}>
                  المحدّد: {formatNumber(selectedIds.length)}
                </Badge>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {sorted.map((p) => {
                  const active = selectedIds.includes(p.input.id);
                  const disabled = !active && selectedIds.length >= MAX_SELECT;
                  return (
                    <button
                      key={p.input.id}
                      type="button"
                      onClick={() => toggle(p.input.id)}
                      disabled={disabled}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border p-3.5 text-right transition",
                        active
                          ? "border-brand-blue bg-blue-50/60 shadow-soft"
                          : "border-slate-200 bg-white hover:border-slate-300",
                        disabled && "cursor-not-allowed opacity-50"
                      )}
                    >
                      <span
                        className={cn(
                          "grid h-6 w-6 shrink-0 place-items-center rounded-md border transition",
                          active
                            ? "border-brand-blue bg-brand-blue text-white"
                            : "border-slate-300 bg-white text-transparent"
                        )}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-brand-slate">
                          {p.input.name}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-500">
                          {PROJECT_TYPE_LABELS[p.input.projectType]} · الجدوى{" "}
                          {formatNumber(p.report.feasibilityScore)}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* جدول المقارنة أو تلميح */}
            {selectedProjects.length >= 2 ? (
              <CompareTable
                projects={selectedProjects}
                onRemove={(id) => toggle(id)}
              />
            ) : (
              <div className="flex items-start gap-3 rounded-2xl border border-cyan-200 bg-cyan-50 p-5 text-cyan-800">
                <Info className="mt-0.5 h-5 w-5 shrink-0" />
                <p className="text-sm leading-relaxed">
                  اختر مشروعين على الأقل من القائمة أعلاه لعرض جدول المقارنة التفصيلي.
                </p>
              </div>
            )}

            {/* رابط إنشاء مشروع */}
            <div className="flex justify-center">
              <Link
                href="/new-project"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                <Plus className="h-4 w-4" />
                إضافة مشروع جديد للمقارنة
              </Link>
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
