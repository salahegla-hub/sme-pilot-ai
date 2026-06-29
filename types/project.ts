// ============================================================
// SME Pilot AI — تعريفات الأنواع (Types)
// ============================================================

/** نوع المشروع */
export type ProjectType =
  | "commercial" // تجاري
  | "service" // خدمي
  | "tech" // تقني
  | "agricultural" // زراعي
  | "industrial" // صناعي
  | "food" // مطاعم ومقاهي
  | "ecommerce"; // تجارة إلكترونية

/** مستوى الطلب المتوقع */
export type DemandLevel = "low" | "medium" | "high";

/** مرحلة المشروع */
export type ProjectStage = "idea" | "planning" | "prototype" | "launched";

/** درجة جاهزية المشروع للتمويل */
export type FundingReadiness =
  | "not-ready" // غير جاهز
  | "needs-improvement" // يحتاج تحسين
  | "partial" // جاهز جزئيًا
  | "ready"; // جاهز

/** مدخلات المشروع كما يُدخلها المستخدم عبر الـ Wizard */
export interface ProjectInput {
  id: string;
  name: string;
  description: string;
  country: string;
  city: string;
  currency: string;
  projectType: ProjectType;

  // السوق والعملاء
  targetAudience: string;
  problem: string;
  competitors: string;
  competitiveAdvantage: string;
  demandLevel: DemandLevel;

  // مصادر الدخل والتكاليف
  revenueSources: string[];
  customRevenueSource: string;
  costItems: string[];
  customCostItem: string;

  // الأرقام المالية
  capitalAvailable: number;
  setupCost: number;
  monthlyExpenses: number;
  averageSellingPrice: number;
  expectedMonthlySales: number;

  // مرحلة المشروع
  stage: ProjectStage;

  createdAt: string;
}

/** تحليل SWOT */
export interface SwotAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

/** عنصر ضمن خطة زمنية */
export interface TimelineItem {
  title: string;
  description: string;
}

/** التقرير الناتج عن تحليل المشروع */
export interface ProjectReport {
  projectId: string;

  // الدرجات
  feasibilityScore: number; // 0..100
  riskScore: number; // 0..100

  // المؤشرات المالية
  monthlyRevenue: number;
  monthlyProfit: number;
  requiredCapital: number;
  breakEvenSales: number; // عدد الوحدات لبلوغ التعادل
  paybackPeriodMonths: number; // قد تكون Infinity إذا لا ربح

  // علامات تحذيرية
  isProfitable: boolean;

  // المحتوى التحليلي (يتولّد ديناميكيًا من المدخلات)
  executiveSummary: string;
  swot: SwotAnalysis;
  thirtyDayPlan: TimelineItem[];
  ninetyDayPlan: TimelineItem[];
  marketingRecommendations: string[];
  operationalRecommendations: string[];
  mistakesToAvoid: string[];
  fundingReadiness: FundingReadiness;

  generatedAt: string;
}

/** المشروع المحفوظ = المدخلات + التقرير */
export interface SavedProject {
  input: ProjectInput;
  report: ProjectReport;
}
