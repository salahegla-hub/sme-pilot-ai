import type {
  DemandLevel,
  FundingReadiness,
  ProjectStage,
  ProjectType,
} from "@/types/project";

/** أنواع المشاريع مع تسمياتها وأيقوناتها */
export const PROJECT_TYPES: {
  value: ProjectType;
  label: string;
  icon: string;
}[] = [
  { value: "commercial", label: "تجاري", icon: "Store" },
  { value: "service", label: "خدمي", icon: "Handshake" },
  { value: "tech", label: "تقني", icon: "Cpu" },
  { value: "agricultural", label: "زراعي", icon: "Sprout" },
  { value: "industrial", label: "صناعي", icon: "Factory" },
  { value: "food", label: "مطاعم ومقاهي", icon: "UtensilsCrossed" },
  { value: "ecommerce", label: "تجارة إلكترونية", icon: "ShoppingCart" },
];

export const PROJECT_TYPE_LABELS: Record<ProjectType, string> =
  PROJECT_TYPES.reduce(
    (acc, t) => ({ ...acc, [t.value]: t.label }),
    {} as Record<ProjectType, string>,
  );

/** مستويات الطلب */
export const DEMAND_LEVELS: { value: DemandLevel; label: string }[] = [
  { value: "low", label: "منخفض" },
  { value: "medium", label: "متوسط" },
  { value: "high", label: "مرتفع" },
];

export const DEMAND_LABELS: Record<DemandLevel, string> = {
  low: "منخفض",
  medium: "متوسط",
  high: "مرتفع",
};

/** مراحل المشروع */
export const PROJECT_STAGES: {
  value: ProjectStage;
  label: string;
  description: string;
  icon: string;
}[] = [
  {
    value: "idea",
    label: "مرحلة الفكرة",
    description: "الفكرة موجودة ولم تبدأ خطوات التنفيذ بعد.",
    icon: "Lightbulb",
  },
  {
    value: "planning",
    label: "التخطيط والتطوير",
    description: "العمل جارٍ على الدراسة والخطة والتجهيز.",
    icon: "ClipboardList",
  },
  {
    value: "prototype",
    label: "نموذج أولي",
    description: "يوجد نموذج أولي أو منتج مبدئي قابل للتجربة.",
    icon: "FlaskConical",
  },
  {
    value: "launched",
    label: "تم الإطلاق / قيد التشغيل",
    description: "المشروع يعمل فعليًا ويخدم عملاء.",
    icon: "Rocket",
  },
];

export const STAGE_LABELS: Record<ProjectStage, string> =
  PROJECT_STAGES.reduce(
    (acc, s) => ({ ...acc, [s.value]: s.label }),
    {} as Record<ProjectStage, string>,
  );

/** مصادر الدخل المقترحة */
export const REVENUE_SOURCES: string[] = [
  "مبيعات المنتجات",
  "رسوم الخدمات",
  "الاشتراكات الشهرية",
  "العمولات",
  "رسوم التوصيل",
  "الإعلانات",
  "الشراكات",
  "الاستشارات",
];

/** بنود التكاليف المقترحة */
export const COST_ITEMS: string[] = [
  "الإيجار",
  "الرواتب",
  "المعدات",
  "المواد الخام",
  "التسويق",
  "التوصيل والشحن",
  "التراخيص",
  "التأمين",
  "البرمجيات",
  "الكهرباء والمياه",
];

/** العملات الشائعة */
export const CURRENCIES: string[] = [
  "USD",
  "QAR",
  "SAR",
  "AED",
  "EGP",
  "KWD",
  "BHD",
  "OMR",
  "JOD",
  "ILS",
  "EUR",
];

/** بيانات جاهزية التمويل (تسمية + لون + وصف) */
export const FUNDING_READINESS_META: Record<
  FundingReadiness,
  { label: string; tone: "red" | "amber" | "cyan" | "green"; description: string }
> = {
  "not-ready": {
    label: "غير جاهز",
    tone: "red",
    description:
      "المؤشرات الحالية لا تدعم التقدّم بطلب تمويل. راجع نموذج الربحية وحجم رأس المال أولًا.",
  },
  "needs-improvement": {
    label: "يحتاج تحسين",
    tone: "amber",
    description:
      "الفكرة واعدة لكنها تحتاج إلى تحسين الأرقام والتمايز قبل مخاطبة الممولين.",
  },
  partial: {
    label: "جاهز جزئيًا",
    tone: "cyan",
    description:
      "المشروع قريب من الجاهزية؛ معالجة نقاط محدودة سترفع فرص القبول بشكل ملموس.",
  },
  ready: {
    label: "جاهز",
    tone: "green",
    description:
      "المؤشرات قوية. يمكنك إعداد ملف التمويل ومخاطبة الجهات الممولة بثقة.",
  },
};
