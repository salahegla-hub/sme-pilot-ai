import type { ProjectInput } from "@/types/project";
import { clamp } from "@/lib/utils";

// ============================================================
// محرّك الحسابات المالية + درجتا الجدوى والمخاطر
// المعادلات مطابقة للمواصفة المعتمدة.
// ============================================================

export interface FinancialMetrics {
  monthlyRevenue: number;
  monthlyProfit: number;
  requiredCapital: number;
  breakEvenSales: number;
  paybackPeriodMonths: number;
  isProfitable: boolean;
}

/** هل لدى المشروع عدد منافسين كبير؟ (تقدير من النص الحر) */
export function hasManyCompetitors(competitors: string): boolean {
  const text = (competitors || "").trim();
  if (!text) return false;
  // إشارات لفظية صريحة
  if (/(كثير|عديد|مزدحم|مشبع|الكثير|تنافس(ية)? شديد)/.test(text)) return true;
  // عدّ العناصر المفصولة بفواصل أو "و" أو أسطر
  const tokens = text
    .split(/[,،\n]|\sو\s/)
    .map((t) => t.trim())
    .filter(Boolean);
  return tokens.length >= 3;
}

/** حساب المؤشرات المالية وفق المعادلات المعتمدة */
export function computeFinancials(input: ProjectInput): FinancialMetrics {
  const {
    averageSellingPrice,
    expectedMonthlySales,
    monthlyExpenses,
    setupCost,
  } = input;

  const monthlyRevenue = averageSellingPrice * expectedMonthlySales;
  const monthlyProfit = monthlyRevenue - monthlyExpenses;
  const requiredCapital = setupCost + monthlyExpenses * 3;

  const breakEvenSales =
    averageSellingPrice > 0 ? monthlyExpenses / averageSellingPrice : Infinity;

  const paybackPeriodMonths =
    monthlyProfit > 0 ? setupCost / monthlyProfit : Infinity;

  return {
    monthlyRevenue,
    monthlyProfit,
    requiredCapital,
    breakEvenSales,
    paybackPeriodMonths,
    isProfitable: monthlyProfit > 0,
  };
}

/**
 * درجة المخاطر (Risk Score)
 * تبدأ من 30 ثم تُعدّل حسب القواعد، وتُقيّد بين 0 و100.
 */
export function computeRiskScore(
  input: ProjectInput,
  financials: FinancialMetrics,
): number {
  let score = 30;

  if (input.setupCost > input.capitalAvailable) score += 20;
  if (hasManyCompetitors(input.competitors)) score += 15;
  if (financials.monthlyProfit <= 0) score += 15;
  if (input.stage === "idea") score += 10;
  if (input.competitiveAdvantage.trim().length > 0) score -= 10;

  return clamp(Math.round(score), 0, 100);
}

/** عتبة اعتبار المخاطر "عالية" */
export const HIGH_RISK_THRESHOLD = 60;

/**
 * درجة الجدوى (Feasibility Score)
 * تبدأ من 50 ثم تُعدّل حسب القواعد، وتُقيّد بين 0 و100.
 * تعتمد على درجة المخاطر، لذا تُحسب بعدها.
 */
export function computeFeasibilityScore(
  input: ProjectInput,
  financials: FinancialMetrics,
  riskScore: number,
): number {
  let score = 50;

  if (financials.monthlyProfit > 0) score += 15;
  if (financials.paybackPeriodMonths <= 12) score += 10;

  if (input.demandLevel === "high") score += 10;
  else if (input.demandLevel === "medium") score += 5;

  if (input.competitiveAdvantage.trim().length > 0) score += 10;
  if (input.targetAudience.trim().length > 0) score += 5;

  if (riskScore >= HIGH_RISK_THRESHOLD) score -= 10;
  if (input.setupCost > input.capitalAvailable) score -= 10;

  return clamp(Math.round(score), 0, 100);
}

/** نتيجة موحّدة لكل الحسابات */
export interface ComputedScores extends FinancialMetrics {
  riskScore: number;
  feasibilityScore: number;
}

export function computeAll(input: ProjectInput): ComputedScores {
  const financials = computeFinancials(input);
  const riskScore = computeRiskScore(input, financials);
  const feasibilityScore = computeFeasibilityScore(
    input,
    financials,
    riskScore,
  );
  return { ...financials, riskScore, feasibilityScore };
}
