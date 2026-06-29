"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Coins,
  Target,
  CalendarClock,
  CalendarRange,
  Megaphone,
  Settings2,
  AlertTriangle,
  BadgeCheck,
  Printer,
  Pencil,
  Plus,
  Save,
  FileSearch,
  ListChecks,
  Layers,
  ArrowUpRight,
  Loader2,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScoreCircle } from "@/components/report/ScoreCircle";
import { MetricCard } from "@/components/report/MetricCard";
import { SWOTCard } from "@/components/report/SWOTCard";
import { Timeline } from "@/components/report/Timeline";
import { ReportSection } from "@/components/report/ReportSection";
import { EmptyState } from "@/components/shared/EmptyState";
import { useToast } from "@/components/shared/Toaster";
import { useProjectsStore } from "@/lib/store";
import {
  PROJECT_TYPE_LABELS,
  STAGE_LABELS,
  DEMAND_LABELS,
  FUNDING_READINESS_META,
} from "@/lib/constants";
import { formatCurrency, formatNumber, formatMonths, formatDate, cn } from "@/lib/utils";
import type { SavedProject } from "@/types/project";

// خريطة لون الجاهزية إلى متغيّرات الشارة واللوحة
const READINESS_TONE: Record<
  "red" | "amber" | "cyan" | "green",
  { badge: "red" | "amber" | "cyan" | "green"; panel: string; text: string }
> = {
  red: { badge: "red", panel: "bg-red-50 border-red-200", text: "text-red-700" },
  amber: { badge: "amber", panel: "bg-amber-50 border-amber-200", text: "text-amber-700" },
  cyan: { badge: "cyan", panel: "bg-cyan-50 border-cyan-200", text: "text-cyan-700" },
  green: {
    badge: "green",
    panel: "bg-emerald-50 border-emerald-200",
    text: "text-emerald-700",
  },
};

// قائمة توصيات بنقاط ملوّنة
function RecoList({
  items,
  tone = "blue",
}: {
  items: string[];
  tone?: "blue" | "cyan" | "amber";
}) {
  const dot =
    tone === "amber"
      ? "bg-amber-100 text-amber-600"
      : tone === "cyan"
        ? "bg-cyan-100 text-cyan-600"
        : "bg-blue-100 text-blue-600";
  const Icon = tone === "amber" ? AlertTriangle : ArrowUpRight;
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((item, i) => (
        <li
          key={i}
          className="report-card flex items-start gap-3 rounded-xl border border-slate-200/70 bg-white p-4 shadow-soft"
        >
          <span className={cn("mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg", dot)}>
            <Icon className="h-3.5 w-3.5" />
          </span>
          <span className="text-sm leading-relaxed text-slate-700">{item}</span>
        </li>
      ))}
    </ul>
  );
}

// ============================================================
// محتوى التقرير
// ============================================================
function ReportContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id");
  const toast = useToast();

  const hydrate = useProjectsStore((s) => s.hydrate);
  const hydrated = useProjectsStore((s) => s.hydrated);
  const getProject = useProjectsStore((s) => s.getProject);
  const saveProject = useProjectsStore((s) => s.saveProject);

  const [project, setProject] = useState<SavedProject | undefined>(undefined);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!id) return;
    setProject(getProject(id));
  }, [id, hydrated, getProject]);

  // أثناء التحميل قبل اكتمال الـ hydrate
  if (!hydrated && !project) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-slate-500">
        <Loader2 className="h-6 w-6 animate-spin" />
        <span className="mr-3 text-sm">جارٍ تحميل التقرير…</span>
      </div>
    );
  }

  if (!project) {
    return (
      <EmptyState
        icon={FileSearch}
        title="لم يتم العثور على التقرير"
        description="قد يكون المعرّف غير صحيح أو حُذف المشروع. يمكنك إنشاء مشروع جديد أو العودة إلى لوحة التحكم."
        actionLabel="إنشاء مشروع جديد"
        actionHref="/new-project"
      />
    );
  }

  const { input, report } = project;
  const currency = input.currency;
  const readiness = FUNDING_READINESS_META[report.fundingReadiness];
  const tone = READINESS_TONE[readiness.tone];

  const handleSave = () => {
    saveProject(input);
    toast("تم حفظ المشروع — يمكنك الرجوع إليه من لوحة التحكم.", "success");
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") window.print();
  };

  return (
    <div className="print-container space-y-8">
      {/* شريط الإجراءات */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Layers className="h-4 w-4" />
          <span>تقرير الجدوى الذكي — {formatDate(report.generatedAt)}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleSave}>
            <Save className="h-4 w-4" />
            حفظ المشروع
          </Button>
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="h-4 w-4" />
            تحميل PDF
          </Button>
          <Link href="/new-project" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
            <Pencil className="h-4 w-4" />
            مشروع جديد بنفس الفكرة
          </Link>
          <Link href="/new-project" className={cn(buttonVariants({ variant: "brand", size: "sm" }))}>
            <Plus className="h-4 w-4" />
            مشروع جديد
          </Link>
        </div>
      </div>

      {/* اللوحة الرئيسية: ملخّص + مؤشّرات الجدوى والمخاطر */}
      <section className="print-block overflow-hidden rounded-3xl border border-white/10 bg-ink-gradient text-white shadow-xl">
        <div className="grid gap-6 p-6 lg:grid-cols-[1.4fr_1fr] lg:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="cyan">{PROJECT_TYPE_LABELS[input.projectType]}</Badge>
              <Badge variant="outline" className="border-white/20 text-slate-200">
                {STAGE_LABELS[input.stage]}
              </Badge>
              <Badge variant="outline" className="border-white/20 text-slate-200">
                الطلب: {DEMAND_LABELS[input.demandLevel]}
              </Badge>
            </div>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">{input.name}</h2>
            <p className="mt-1 text-sm text-slate-400">
              {[input.city, input.country].filter(Boolean).join("، ")}
            </p>

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-cyan">
                الملخّص التنفيذي
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {report.executiveSummary}
              </p>
            </div>

            {/* شارة جاهزية التمويل */}
            <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5">
              <BadgeCheck className="h-5 w-5 text-brand-cyan" />
              <div>
                <p className="text-[11px] text-slate-400">جاهزية التمويل</p>
                <p className="text-sm font-bold text-white">{readiness.label}</p>
              </div>
            </div>
          </div>

          {/* المؤشّرات الدائرية */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1 lg:gap-3">
            <div className="flex items-center justify-center rounded-2xl bg-white/5 p-4">
              <ScoreCircle value={report.feasibilityScore} label="درجة الجدوى" size={150} />
            </div>
            <div className="flex items-center justify-center rounded-2xl bg-white/5 p-4">
              <ScoreCircle value={report.riskScore} label="درجة المخاطر" invert size={150} />
            </div>
          </div>
        </div>
      </section>

      {/* تحذير عدم الربحية */}
      {!report.isProfitable && (
        <div className="print-block flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5">
          <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-red-100 text-red-600">
            <AlertTriangle className="h-5 w-5" />
          </span>
          <div>
            <p className="font-bold text-red-700">المشروع غير مربح حسب المدخلات الحالية</p>
            <p className="mt-1 text-sm leading-relaxed text-red-600/90">
              صافي الربح الشهري المتوقّع لا يتجاوز الصفر. راجع متوسط سعر البيع، أو عدد
              المبيعات المتوقّع، أو المصاريف الشهرية، لتحسين النموذج المالي قبل المضي قدمًا.
            </p>
          </div>
        </div>
      )}

      {/* المؤشّرات المالية */}
      <ReportSection
        icon={Coins}
        eyebrow="القراءة المالية"
        title="المؤشّرات المالية الأساسية"
        subtitle="محسوبة آليًا من الأرقام التي أدخلتها."
        className="report-section"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <MetricCard
            icon={Wallet}
            tone="blue"
            label="رأس المال المطلوب"
            value={formatCurrency(report.requiredCapital, currency)}
            hint="تكلفة التأسيس + 3 أشهر تشغيل"
          />
          <MetricCard
            icon={TrendingUp}
            tone="cyan"
            label="الإيرادات الشهرية"
            value={formatCurrency(report.monthlyRevenue, currency)}
            hint="سعر البيع × عدد المبيعات"
          />
          <MetricCard
            icon={TrendingDown}
            tone="neutral"
            label="المصاريف الشهرية"
            value={formatCurrency(input.monthlyExpenses, currency)}
            hint="إجمالي التكاليف التشغيلية"
          />
          <MetricCard
            icon={report.isProfitable ? TrendingUp : TrendingDown}
            tone={report.isProfitable ? "green" : "red"}
            label="صافي الربح الشهري"
            value={formatCurrency(report.monthlyProfit, currency)}
            hint={report.isProfitable ? "إيرادات أعلى من المصاريف" : "المصاريف تتجاوز الإيرادات"}
          />
          <MetricCard
            icon={Target}
            tone="cyan"
            label="نقطة التعادل"
            value={`${formatNumber(report.breakEvenSales)} وحدة/شهر`}
            hint="عدد المبيعات لتغطية المصاريف"
          />
          <MetricCard
            icon={CalendarClock}
            tone="blue"
            label="مدة استرداد رأس المال"
            value={formatMonths(report.paybackPeriodMonths)}
            hint="زمن تغطية تكلفة التأسيس"
          />
        </div>
      </ReportSection>

      {/* تحليل SWOT */}
      <ReportSection
        icon={Layers}
        eyebrow="التحليل الاستراتيجي"
        title="تحليل SWOT"
        subtitle="نقاط القوة والضعف والفرص والتهديدات المستخلصة من بيانات مشروعك."
        className="report-section"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <SWOTCard kind="strengths" items={report.swot.strengths} />
          <SWOTCard kind="weaknesses" items={report.swot.weaknesses} />
          <SWOTCard kind="opportunities" items={report.swot.opportunities} />
          <SWOTCard kind="threats" items={report.swot.threats} />
        </div>
      </ReportSection>

      {/* خطط التنفيذ */}
      <div className="grid gap-6 lg:grid-cols-2">
        <ReportSection
          icon={CalendarClock}
          eyebrow="التنفيذ المبكّر"
          title="خطة أول 30 يومًا"
          subtitle="خطوات الانطلاق الأولى."
          className="report-section"
        >
          <Timeline items={report.thirtyDayPlan} accent="blue" />
        </ReportSection>

        <ReportSection
          icon={CalendarRange}
          eyebrow="التوسّع والنمو"
          title="خطة أول 90 يومًا"
          subtitle="ترسيخ النموذج والتوسّع."
          className="report-section"
        >
          <Timeline items={report.ninetyDayPlan} accent="cyan" />
        </ReportSection>
      </div>

      {/* التوصيات التسويقية */}
      <ReportSection
        icon={Megaphone}
        eyebrow="النمو والوصول"
        title="توصيات تسويقية"
        subtitle="مقترحات لاكتساب العملاء وبناء العلامة."
        className="report-section"
      >
        <RecoList items={report.marketingRecommendations} tone="cyan" />
      </ReportSection>

      {/* التوصيات التشغيلية */}
      <ReportSection
        icon={Settings2}
        eyebrow="الكفاءة التشغيلية"
        title="توصيات تشغيلية"
        subtitle="مقترحات لإدارة العمليات والتكاليف."
        className="report-section"
      >
        <RecoList items={report.operationalRecommendations} tone="blue" />
      </ReportSection>

      {/* أخطاء يجب تجنّبها */}
      <ReportSection
        icon={AlertTriangle}
        eyebrow="إدارة المخاطر"
        title="أخطاء يجب تجنّبها"
        subtitle="مزالق شائعة قد تعرقل مشاريع مماثلة."
        className="report-section"
      >
        <RecoList items={report.mistakesToAvoid} tone="amber" />
      </ReportSection>

      {/* جاهزية التمويل */}
      <ReportSection
        icon={ListChecks}
        eyebrow="الخطوة التالية"
        title="جاهزية المشروع للتمويل"
        className="report-section"
      >
        <div className={cn("report-card rounded-2xl border p-6", tone.panel)}>
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant={tone.badge}>{readiness.label}</Badge>
            <span className={cn("text-sm font-semibold", tone.text)}>
              الجدوى {formatNumber(report.feasibilityScore)}/100 · المخاطر{" "}
              {formatNumber(report.riskScore)}/100
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            {readiness.description}
          </p>
        </div>
      </ReportSection>

      {/* تذييل التقرير عند الطباعة */}
      <div className="print-block hidden items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-400 print:flex">
        <span>SME Pilot AI — تقرير الجدوى الذكي</span>
        <span>{formatDate(report.generatedAt)}</span>
      </div>

      {/* إجراءات سفلية */}
      <div className="no-print flex flex-wrap items-center justify-center gap-3 pt-2">
        <Button variant="brand" size="lg" onClick={handlePrint}>
          <Printer className="h-4 w-4" />
          تحميل التقرير PDF
        </Button>
        <Link href="/dashboard" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
          العودة إلى لوحة التحكم
        </Link>
      </div>
    </div>
  );
}

// ============================================================
// الصفحة (مع حدود Suspense لاستخدام useSearchParams)
// ============================================================
function ReportFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center text-slate-500">
      <Loader2 className="h-6 w-6 animate-spin" />
      <span className="mr-3 text-sm">جارٍ التحضير…</span>
    </div>
  );
}

export default function ReportPage() {
  return (
    <AppShell
      title="تقرير المشروع"
      description="قراءة متكاملة لجدوى مشروعك ومخاطره وخطّته التنفيذية."
    >
      <Suspense fallback={<ReportFallback />}>
        <ReportContent />
      </Suspense>
    </AppShell>
  );
}
