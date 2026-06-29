"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Store,
  Handshake,
  Cpu,
  Sprout,
  Factory,
  UtensilsCrossed,
  ShoppingCart,
  Lightbulb,
  ClipboardList,
  FlaskConical,
  Rocket,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Check,
  type LucideIcon,
} from "lucide-react";

import type {
  DemandLevel,
  ProjectInput,
  ProjectStage,
  ProjectType,
} from "@/types/project";
import {
  COST_ITEMS,
  CURRENCIES,
  DEMAND_LEVELS,
  PROJECT_STAGES,
  PROJECT_TYPES,
  REVENUE_SOURCES,
} from "@/lib/constants";
import { cn, generateId } from "@/lib/utils";
import { useProjectsStore } from "@/lib/store";
import { useToast } from "@/components/shared/Toaster";

import { Stepper } from "@/components/project/Stepper";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

const TYPE_ICONS: Record<ProjectType, LucideIcon> = {
  commercial: Store,
  service: Handshake,
  tech: Cpu,
  agricultural: Sprout,
  industrial: Factory,
  food: UtensilsCrossed,
  ecommerce: ShoppingCart,
};

const STAGE_ICONS: Record<ProjectStage, LucideIcon> = {
  idea: Lightbulb,
  planning: ClipboardList,
  prototype: FlaskConical,
  launched: Rocket,
};

const STEPS = [
  { title: "معلومات المشروع" },
  { title: "السوق والعملاء" },
  { title: "مصادر الدخل" },
  { title: "التكاليف" },
  { title: "مرحلة المشروع" },
];

function createEmptyInput(): ProjectInput {
  return {
    id: generateId(),
    name: "",
    description: "",
    country: "",
    city: "",
    currency: "USD",
    projectType: "commercial",
    targetAudience: "",
    problem: "",
    competitors: "",
    competitiveAdvantage: "",
    demandLevel: "medium",
    revenueSources: [],
    customRevenueSource: "",
    costItems: [],
    customCostItem: "",
    capitalAvailable: 0,
    setupCost: 0,
    monthlyExpenses: 0,
    averageSellingPrice: 0,
    expectedMonthlySales: 0,
    stage: "idea",
    createdAt: new Date().toISOString(),
  };
}

/** حقل معنون قابل لإعادة الاستخدام */
function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label required={required}>{label}</Label>
      {children}
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function parseNumber(value: string): number {
  const n = parseFloat(value.replace(/[^\d.]/g, ""));
  return isNaN(n) ? 0 : n;
}

export function ProjectWizard() {
  const router = useRouter();
  const toast = useToast();
  const saveProject = useProjectsStore((s) => s.saveProject);

  const [step, setStep] = React.useState(0);
  const [input, setInput] = React.useState<ProjectInput>(createEmptyInput);

  const update = <K extends keyof ProjectInput>(
    key: K,
    value: ProjectInput[K],
  ) => setInput((prev) => ({ ...prev, [key]: value }));

  /** تحقّق الخطوة الحالية، يُعيد رسالة خطأ أو null */
  function validateStep(s: number): string | null {
    if (s === 0) {
      if (!input.name.trim()) return "يرجى إدخال اسم المشروع.";
      if (!input.country.trim()) return "يرجى إدخال الدولة.";
    }
    if (s === 1) {
      if (!input.targetAudience.trim())
        return "يرجى تحديد الفئة المستهدفة.";
      if (!input.problem.trim())
        return "يرجى وصف المشكلة التي يحلها المشروع.";
    }
    if (s === 3) {
      if (input.averageSellingPrice <= 0)
        return "يرجى إدخال متوسط سعر البيع (أكبر من صفر).";
      if (input.expectedMonthlySales <= 0)
        return "يرجى إدخال عدد المبيعات المتوقع شهريًا.";
      if (input.monthlyExpenses <= 0)
        return "يرجى إدخال المصاريف الشهرية المتوقعة.";
    }
    return null;
  }

  const goNext = () => {
    const error = validateStep(step);
    if (error) {
      toast(error, "error");
      return;
    }
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
    if (typeof window !== "undefined")
      window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    setStep((s) => Math.max(0, s - 1));
    if (typeof window !== "undefined")
      window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = () => {
    // التحقّق من كل الخطوات الحرجة قبل التوليد
    for (let i = 0; i < STEPS.length; i++) {
      const error = validateStep(i);
      if (error) {
        setStep(i);
        toast(error, "error");
        return;
      }
    }
    const id = saveProject(input);
    toast("تم إنشاء التقرير وحفظ المشروع", "success");
    router.push(`/report?id=${id}`);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <Stepper steps={STEPS} current={step} />
      </div>

      <Card className="animate-fade-up">
        <CardContent className="p-6 sm:p-8">
          {/* الخطوة 1: معلومات المشروع */}
          {step === 0 && (
            <div className="space-y-5">
              <Field label="اسم المشروع" required>
                <Input
                  value={input.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="مثال: متجر القهوة المختصة"
                />
              </Field>

              <Field label="وصف الفكرة">
                <Textarea
                  value={input.description}
                  onChange={(e) => update("description", e.target.value)}
                  placeholder="اشرح فكرة مشروعك باختصار…"
                />
              </Field>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="الدولة" required>
                  <Input
                    value={input.country}
                    onChange={(e) => update("country", e.target.value)}
                    placeholder="مثال: قطر"
                  />
                </Field>
                <Field label="المدينة">
                  <Input
                    value={input.city}
                    onChange={(e) => update("city", e.target.value)}
                    placeholder="مثال: الدوحة"
                  />
                </Field>
              </div>

              <Field label="العملة">
                <Select
                  value={input.currency}
                  onChange={(e) => update("currency", e.target.value)}
                  options={CURRENCIES.map((c) => ({ value: c, label: c }))}
                />
              </Field>

              <Field label="نوع المشروع" required>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {PROJECT_TYPES.map((t) => {
                    const Icon = TYPE_ICONS[t.value];
                    const active = input.projectType === t.value;
                    return (
                      <button
                        key={t.value}
                        type="button"
                        onClick={() => update("projectType", t.value)}
                        className={cn(
                          "flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-all",
                          active
                            ? "border-brand-blue bg-brand-blue/5 shadow-sm"
                            : "border-border bg-card hover:border-brand-blue/40",
                        )}
                      >
                        <Icon
                          className={cn(
                            "size-6",
                            active ? "text-brand-blue" : "text-muted-foreground",
                          )}
                        />
                        <span
                          className={cn(
                            "text-xs font-semibold",
                            active ? "text-foreground" : "text-muted-foreground",
                          )}
                        >
                          {t.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </Field>
            </div>
          )}

          {/* الخطوة 2: السوق والعملاء */}
          {step === 1 && (
            <div className="space-y-5">
              <Field label="الفئة المستهدفة" required>
                <Input
                  value={input.targetAudience}
                  onChange={(e) => update("targetAudience", e.target.value)}
                  placeholder="مثال: الموظفون الشباب في مراكز الأعمال"
                />
              </Field>

              <Field label="المشكلة التي يحلها المشروع" required>
                <Textarea
                  value={input.problem}
                  onChange={(e) => update("problem", e.target.value)}
                  placeholder="ما الألم أو الحاجة التي يعالجها مشروعك؟"
                />
              </Field>

              <Field
                label="المنافسون"
                hint="افصل بين المنافسين بفاصلة. عدد المنافسين يؤثر في تقدير المخاطر."
              >
                <Textarea
                  value={input.competitors}
                  onChange={(e) => update("competitors", e.target.value)}
                  placeholder="مثال: مقهى أ، مقهى ب، سلسلة ج"
                />
              </Field>

              <Field label="ميزة المشروع التنافسية">
                <Textarea
                  value={input.competitiveAdvantage}
                  onChange={(e) =>
                    update("competitiveAdvantage", e.target.value)
                  }
                  placeholder="ما الذي يميّزك ويصعب على المنافس تقليده؟"
                />
              </Field>

              <Field label="حجم الطلب المتوقع">
                <div className="grid grid-cols-3 gap-2.5">
                  {DEMAND_LEVELS.map((d) => {
                    const active = input.demandLevel === d.value;
                    return (
                      <button
                        key={d.value}
                        type="button"
                        onClick={() =>
                          update("demandLevel", d.value as DemandLevel)
                        }
                        className={cn(
                          "rounded-xl border py-3 text-sm font-semibold transition-all",
                          active
                            ? "border-brand-cyan bg-brand-cyan/5 text-foreground shadow-sm"
                            : "border-border bg-card text-muted-foreground hover:border-brand-cyan/40",
                        )}
                      >
                        {d.label}
                      </button>
                    );
                  })}
                </div>
              </Field>
            </div>
          )}

          {/* الخطوة 3: مصادر الدخل */}
          {step === 2 && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                اختر مصادر الدخل المتوقعة لمشروعك. يمكنك إضافة مصدر مخصّص.
              </p>
              <CheckboxGroup
                options={REVENUE_SOURCES}
                selected={input.revenueSources}
                onSelectedChange={(next) => update("revenueSources", next)}
                customValue={input.customRevenueSource}
                onCustomValueChange={(v) => update("customRevenueSource", v)}
                customPlaceholder="أضف مصدر دخل مخصّص…"
              />
            </div>
          )}

          {/* الخطوة 4: التكاليف */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  حدّد بنود التكاليف المتوقّعة. يمكنك إضافة بند مخصّص.
                </p>
                <CheckboxGroup
                  options={COST_ITEMS}
                  selected={input.costItems}
                  onSelectedChange={(next) => update("costItems", next)}
                  customValue={input.customCostItem}
                  onCustomValueChange={(v) => update("customCostItem", v)}
                  customPlaceholder="أضف بند تكلفة مخصّص…"
                />
              </div>

              <div className="rounded-xl border border-border bg-muted/30 p-5">
                <h4 className="mb-4 font-display text-sm font-bold text-foreground">
                  الأرقام المالية ({input.currency})
                </h4>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="رأس المال المتوفر">
                    <Input
                      inputMode="decimal"
                      value={input.capitalAvailable || ""}
                      onChange={(e) =>
                        update("capitalAvailable", parseNumber(e.target.value))
                      }
                      placeholder="0"
                    />
                  </Field>
                  <Field label="تكلفة التأسيس المتوقعة">
                    <Input
                      inputMode="decimal"
                      value={input.setupCost || ""}
                      onChange={(e) =>
                        update("setupCost", parseNumber(e.target.value))
                      }
                      placeholder="0"
                    />
                  </Field>
                  <Field label="المصاريف الشهرية المتوقعة" required>
                    <Input
                      inputMode="decimal"
                      value={input.monthlyExpenses || ""}
                      onChange={(e) =>
                        update("monthlyExpenses", parseNumber(e.target.value))
                      }
                      placeholder="0"
                    />
                  </Field>
                  <Field label="متوسط سعر البيع" required>
                    <Input
                      inputMode="decimal"
                      value={input.averageSellingPrice || ""}
                      onChange={(e) =>
                        update(
                          "averageSellingPrice",
                          parseNumber(e.target.value),
                        )
                      }
                      placeholder="0"
                    />
                  </Field>
                  <Field label="عدد المبيعات المتوقع شهريًا" required>
                    <Input
                      inputMode="decimal"
                      value={input.expectedMonthlySales || ""}
                      onChange={(e) =>
                        update(
                          "expectedMonthlySales",
                          parseNumber(e.target.value),
                        )
                      }
                      placeholder="0"
                    />
                  </Field>
                </div>
              </div>
            </div>
          )}

          {/* الخطوة 5: مرحلة المشروع */}
          {step === 4 && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                في أي مرحلة يقع مشروعك حاليًا؟
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {PROJECT_STAGES.map((s) => {
                  const Icon = STAGE_ICONS[s.value];
                  const active = input.stage === s.value;
                  return (
                    <button
                      key={s.value}
                      type="button"
                      onClick={() => update("stage", s.value)}
                      className={cn(
                        "flex items-start gap-3.5 rounded-xl border p-4 text-start transition-all",
                        active
                          ? "border-brand-blue bg-brand-blue/5 shadow-sm"
                          : "border-border bg-card hover:border-brand-blue/40",
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-lg",
                          active
                            ? "bg-brand-gradient text-white"
                            : "bg-muted text-muted-foreground",
                        )}
                      >
                        <Icon className="size-5" />
                      </span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-foreground">
                            {s.label}
                          </span>
                          {active && (
                            <Check className="size-4 text-brand-blue" strokeWidth={3} />
                          )}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          {s.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* أزرار التنقّل */}
          <div className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-6">
            <Button
              variant="outline"
              onClick={goBack}
              disabled={step === 0}
              className={cn(step === 0 && "invisible")}
            >
              <ArrowRight className="size-4" />
              السابق
            </Button>

            {step < STEPS.length - 1 ? (
              <Button variant="brand" onClick={goNext}>
                التالي
                <ArrowLeft className="size-4" />
              </Button>
            ) : (
              <Button variant="success" size="lg" onClick={handleSubmit}>
                <Sparkles className="size-4" />
                إنشاء التقرير الذكي
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
