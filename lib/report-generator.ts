import type {
  FundingReadiness,
  ProjectInput,
  ProjectReport,
  ProjectType,
  SwotAnalysis,
  TimelineItem,
} from "@/types/project";
import {
  computeAll,
  hasManyCompetitors,
  HIGH_RISK_THRESHOLD,
  type ComputedScores,
} from "@/lib/calculations";
import { PROJECT_TYPE_LABELS } from "@/lib/constants";
import { formatCurrency, formatMonths, formatNumber } from "@/lib/utils";

// ============================================================
// توليد محتوى التقرير ديناميكيًا اعتمادًا على مدخلات المستخدم
// ============================================================

/** أولويات تشغيلية مخصّصة لكل نوع مشروع */
const OPERATIONS_BY_TYPE: Record<ProjectType, string[]> = {
  commercial: [
    "ابنِ علاقة مباشرة مع موردين بديلين لتأمين المخزون وتفادي انقطاع التوريد.",
    "اضبط دورة المخزون ومعدّل الدوران لتقليل رأس المال المجمّد في البضاعة.",
    "حدّد نقاط البيع الأعلى ربحية وركّز جهد العرض والتسعير عليها.",
  ],
  service: [
    "وثّق إجراءات تقديم الخدمة (SOPs) لضمان جودة ثابتة مع توسّع الفريق.",
    "اعتمد نظام حجز ومتابعة عملاء لقياس رضاهم ومعدّل تكرار الطلب.",
    "سعّر الخدمة على أساس القيمة لا الوقت فقط، وراقب هامش الربح لكل عميل.",
  ],
  tech: [
    "اعتمد دورات تطوير قصيرة مع إطلاق مبكر وجمع تغذية راجعة من المستخدمين الأوائل.",
    "راقب مؤشرات المنتج الأساسية: التفعيل، الاحتفاظ، ومعدّل التحوّل المدفوع.",
    "خطّط للبنية التقنية لتتحمّل النمو دون إعادة بناء مكلفة لاحقًا.",
  ],
  agricultural: [
    "أمّن سلسلة التبريد والتخزين لتقليل الفاقد بعد الحصاد.",
    "نوّع قنوات التصريف (جملة، تجزئة، تعاقدات) لتقليل تقلّب الأسعار.",
    "راقب تكاليف المدخلات (بذور، أعلاف، طاقة) فهي المحرّك الأكبر للهامش.",
  ],
  industrial: [
    "احسب الطاقة الإنتاجية الفعلية ونقطة الكفاءة قبل التوسّع في الطلبات.",
    "اعتمد ضبط جودة على خط الإنتاج لتقليل نسبة الهدر وإعادة التصنيع.",
    "تفاوض على عقود توريد طويلة للمواد الخام لتثبيت التكلفة.",
  ],
  food: [
    "اضبط تكلفة الطبق (Food Cost) ضمن نسبة صحية من سعر البيع.",
    "قلّل الهدر عبر إدارة دقيقة للمخزون والمكوّنات القابلة للتلف.",
    "استثمر في سرعة الخدمة وتجربة المكان فهما محركا التكرار والتوصية.",
  ],
  ecommerce: [
    "حسّن تكلفة اكتساب العميل (CAC) مقابل قيمته على المدى (LTV).",
    "اضبط عمليات الشحن والإرجاع فهي نقطة التسرّب الأكبر في الهامش.",
    "اعتمد صفحات منتج وتجربة دفع سريعة لرفع معدّل إتمام الطلب.",
  ],
};

/** قنوات تسويق مخصّصة لكل نوع مشروع */
const MARKETING_BY_TYPE: Record<ProjectType, string[]> = {
  commercial: [
    "فعّل التسويق المحلي والعروض الموسمية لجذب الزبائن القريبين جغرافيًا.",
    "ابنِ برنامج ولاء بسيط يرفع تكرار الشراء ومتوسط قيمة الفاتورة.",
  ],
  service: [
    "اجمع شهادات العملاء ودراسات حالة، فهي الأقوى في بيع الخدمات.",
    "اعتمد التسويق بالإحالة (Referral) لأن الخدمات تنتشر بالتوصية.",
  ],
  tech: [
    "أنشئ محتوى تعليميًا يوضّح المشكلة والحل لبناء ثقة جمهور تقني.",
    "اعتمد نموذج تجربة مجانية أو Freemium لتسريع التبنّي.",
  ],
  agricultural: [
    "أبرز جودة المنتج ومصدره المحلي كميزة تفضيلية لدى المستهلك.",
    "ابنِ شراكات مع متاجر ومطاعم لتأمين طلب ثابت ومتكرر.",
  ],
  industrial: [
    "ركّز على البيع المؤسسي (B2B) عبر عروض فنية وعيّنات وكفاءة تكلفة.",
    "شارك في المعارض المتخصّصة لبناء شبكة موزّعين وعملاء جملة.",
  ],
  food: [
    "استثمر في التصوير الاحترافي والحضور على خرائط ومنصات الطعام.",
    "أطلق عروض افتتاح وتجارب تذوّق لتحفيز الزيارة الأولى والتقييمات.",
  ],
  ecommerce: [
    "اعتمد إعلانات الأداء المدفوعة مع قياس دقيق للعائد على الإنفاق (ROAS).",
    "ابنِ قائمة بريدية ورسائل استرجاع للسلات المتروكة لرفع التحويل.",
  ],
};

/** بناء تحليل SWOT ديناميكيًا */
function buildSwot(
  input: ProjectInput,
  scores: ComputedScores,
): SwotAnalysis {
  const typeLabel = PROJECT_TYPE_LABELS[input.projectType];
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const opportunities: string[] = [];
  const threats: string[] = [];

  // نقاط القوة
  if (input.competitiveAdvantage.trim()) {
    strengths.push(`ميزة تنافسية واضحة: ${input.competitiveAdvantage.trim()}`);
  }
  if (scores.isProfitable) {
    strengths.push(
      `نموذج ربحي مبدئيًا بصافي شهري متوقع ${formatCurrency(
        scores.monthlyProfit,
        input.currency,
      )}.`,
    );
  }
  if (input.demandLevel === "high") {
    strengths.push("طلب مرتفع متوقع على المنتج/الخدمة يدعم سرعة النمو.");
  }
  if (input.capitalAvailable >= scores.requiredCapital) {
    strengths.push("رأس المال المتوفر يغطي الاحتياج التشغيلي للانطلاق.");
  }
  if (input.revenueSources.length + (input.customRevenueSource ? 1 : 0) >= 2) {
    strengths.push("تعدّد مصادر الدخل يقلّل الاعتماد على مصدر واحد.");
  }
  if (input.stage === "launched" || input.stage === "prototype") {
    strengths.push("وجود نموذج/تشغيل فعلي يقلّل مخاطر التنفيذ مقارنة بالفكرة المجرّدة.");
  }
  if (strengths.length === 0) {
    strengths.push("توجد فكرة واضحة قابلة للتطوير إلى نموذج عمل.");
  }

  // نقاط الضعف
  if (!scores.isProfitable) {
    weaknesses.push("المدخلات الحالية لا تحقّق ربحًا شهريًا موجبًا.");
  }
  if (input.setupCost > input.capitalAvailable) {
    weaknesses.push(
      `تكلفة التأسيس (${formatCurrency(
        input.setupCost,
        input.currency,
      )}) تتجاوز رأس المال المتوفر (${formatCurrency(
        input.capitalAvailable,
        input.currency,
      )}).`,
    );
  }
  if (!input.competitiveAdvantage.trim()) {
    weaknesses.push("غياب ميزة تنافسية محدّدة يضعف التمايز عن المنافسين.");
  }
  if (input.stage === "idea") {
    weaknesses.push("المشروع في مرحلة الفكرة دون تحقّق ميداني للافتراضات.");
  }
  if (isFinite(scores.paybackPeriodMonths) && scores.paybackPeriodMonths > 18) {
    weaknesses.push(
      `مدة استرداد رأس المال طويلة نسبيًا (${formatMonths(
        scores.paybackPeriodMonths,
      )}).`,
    );
  }
  if (weaknesses.length === 0) {
    weaknesses.push("لا توجد نقاط ضعف جوهرية ظاهرة في المدخلات؛ يُنصح باختبار الافتراضات ميدانيًا.");
  }

  // الفرص
  opportunities.push(`نمو الطلب في قطاع ${typeLabel} يتيح توسعة الحصة السوقية.`);
  if (input.problem.trim()) {
    opportunities.push(
      "حلّ مشكلة حقيقية لدى العملاء يفتح بابًا لولاء وتوصية عضوية.",
    );
  }
  if (input.demandLevel !== "low") {
    opportunities.push("إمكانية التوسّع الجغرافي أو توسيع خطوط الإيراد بعد إثبات النموذج.");
  }
  opportunities.push("توظيف الأدوات الرقمية لخفض التكلفة وتحسين الوصول للعملاء.");

  // التهديدات
  if (hasManyCompetitors(input.competitors)) {
    threats.push("سوق مزدحم بالمنافسين قد يضغط على الأسعار والهوامش.");
  } else if (input.competitors.trim()) {
    threats.push(`منافسة قائمة من: ${input.competitors.trim()}.`);
  } else {
    threats.push("غياب معرفة دقيقة بالمنافسين قد يخفي ضغوطًا سوقية محتملة.");
  }
  if (scores.riskScore >= HIGH_RISK_THRESHOLD) {
    threats.push("ارتفاع مؤشر المخاطر يستوجب خطة تخفيف قبل التوسّع.");
  }
  threats.push("تقلّب التكاليف (إيجار/مواد/طاقة) قد يضغط على الربحية.");
  threats.push("تغيّر سلوك العملاء أو الظروف الاقتصادية قد يؤثر على الطلب.");

  return { strengths, weaknesses, opportunities, threats };
}

/** خطة أول 30 يومًا (مخصّصة حسب المرحلة والنوع) */
function buildThirtyDayPlan(input: ProjectInput): TimelineItem[] {
  const plan: TimelineItem[] = [
    {
      title: "تثبيت نموذج العمل",
      description:
        "صياغة عرض القيمة بوضوح، وتحديد الشريحة المستهدفة الأولى، والتسعير المبدئي.",
    },
    {
      title: "اختبار الافتراضات",
      description:
        "إجراء مقابلات مع 10–20 عميلًا محتملًا للتحقّق من المشكلة والاستعداد للدفع.",
    },
  ];

  if (input.stage === "idea" || input.stage === "planning") {
    plan.push({
      title: "بناء أصغر نسخة قابلة للتجربة (MVP)",
      description:
        "إطلاق نسخة مبسّطة بأقل تكلفة لاختبار الطلب الفعلي قبل الاستثمار الكامل.",
    });
  } else {
    plan.push({
      title: "تحسين العرض الحالي",
      description:
        "تحليل بيانات التشغيل الحالية وتحسين أكثر نقاط التسرّب تأثيرًا على الربح.",
    });
  }

  plan.push(
    {
      title: "تجهيز القناة الأولى للوصول",
      description:
        "اختيار قناة تسويق واحدة عالية الأثر والبدء بحملة تجريبية محدودة الميزانية.",
    },
    {
      title: "ضبط المؤشرات",
      description:
        "تحديد 3 مؤشرات أساسية للمتابعة (الإيراد، التكلفة، عدد العملاء) ومراقبتها أسبوعيًا.",
    },
  );

  return plan;
}

/** خطة أول 90 يومًا */
function buildNinetyDayPlan(
  input: ProjectInput,
  scores: ComputedScores,
): TimelineItem[] {
  const plan: TimelineItem[] = [
    {
      title: "الوصول إلى نقطة التعادل التشغيلي",
      description: `استهداف ما لا يقل عن ${formatNumber(
        Math.ceil(isFinite(scores.breakEvenSales) ? scores.breakEvenSales : 0),
      )} وحدة بيع شهريًا لتغطية المصاريف.`,
    },
    {
      title: "ترسيخ قنوات الإيراد",
      description:
        "تثبيت المصدر الأساسي للدخل وتجربة مصدر ثانٍ مكمّل لرفع متوسط قيمة العميل.",
    },
    {
      title: "بناء العمليات القابلة للتكرار",
      description:
        "توثيق الإجراءات وأتمتة المهام المتكرّرة لتقليل الاعتماد على المؤسّس.",
    },
    {
      title: "تحسين وحدة الاقتصاد (Unit Economics)",
      description:
        "خفض تكلفة اكتساب العميل ورفع الهامش لكل عملية بيع عبر التسعير والكفاءة.",
    },
  ];

  if (input.setupCost > input.capitalAvailable || !scores.isProfitable) {
    plan.push({
      title: "تأمين التمويل أو تحسين النموذج",
      description:
        "إمّا إعادة هيكلة التكاليف لبلوغ الربحية، أو إعداد ملف تمويل مدعوم بأرقام واقعية.",
    });
  } else {
    plan.push({
      title: "الإعداد للتوسّع",
      description:
        "وضع خطة توسّع تدريجي (منتج/سوق/فريق) بناءً على نتائج الأشهر الأولى.",
    });
  }

  return plan;
}

/** التوصيات التسويقية */
function buildMarketingRecommendations(input: ProjectInput): string[] {
  const recs = [...MARKETING_BY_TYPE[input.projectType]];
  if (input.targetAudience.trim()) {
    recs.unshift(
      `وجّه الرسالة بدقّة نحو شريحتك المستهدفة: ${input.targetAudience.trim()}.`,
    );
  }
  recs.push("ابدأ بقناة واحدة وأتقنها قبل التوسّع لقنوات متعددة.");
  return recs;
}

/** التوصيات التشغيلية */
function buildOperationalRecommendations(
  input: ProjectInput,
  scores: ComputedScores,
): string[] {
  const recs = [...OPERATIONS_BY_TYPE[input.projectType]];
  if (!scores.isProfitable) {
    recs.unshift(
      "أولوية قصوى: إعادة ضبط التسعير أو خفض المصاريف للوصول إلى ربح شهري موجب.",
    );
  }
  recs.push("راجع المؤشرات المالية شهريًا واتخذ قرارات مبنية على الأرقام.");
  return recs;
}

/** أخطاء يجب تجنّبها */
function buildMistakes(input: ProjectInput, scores: ComputedScores): string[] {
  const mistakes: string[] = [
    "إنفاق رأس المال بالكامل قبل التحقّق من الطلب الفعلي.",
    "تجاهل حساب نقطة التعادل ومتابعة التدفّق النقدي شهريًا.",
    "محاولة استهداف كل العملاء بدل التركيز على شريحة واضحة أولًا.",
  ];
  if (input.setupCost > input.capitalAvailable) {
    mistakes.push("الانطلاق بتكلفة تأسيس أعلى من رأس المال دون خطة تمويل واضحة.");
  }
  if (!input.competitiveAdvantage.trim()) {
    mistakes.push("الدخول للسوق دون تمايز واضح يجعل المنافسة على السعر فقط.");
  }
  if (input.stage === "idea") {
    mistakes.push("الاستثمار الكبير في الفكرة قبل بناء نموذج أولي يختبر الافتراضات.");
  }
  mistakes.push("إهمال خدمة العملاء وتجربة ما بعد البيع التي تصنع التكرار والتوصية.");
  return mistakes;
}

/** تحديد جاهزية التمويل من الدرجات والأرقام */
function determineFundingReadiness(
  input: ProjectInput,
  scores: ComputedScores,
): FundingReadiness {
  const capitalCoversMost =
    input.capitalAvailable >= scores.requiredCapital * 0.6;

  if (
    scores.feasibilityScore >= 75 &&
    scores.riskScore <= 45 &&
    scores.isProfitable &&
    capitalCoversMost
  ) {
    return "ready";
  }
  if (scores.feasibilityScore >= 62 && scores.isProfitable) {
    return "partial";
  }
  if (scores.feasibilityScore >= 48) {
    return "needs-improvement";
  }
  return "not-ready";
}

/** الملخص التنفيذي */
function buildExecutiveSummary(
  input: ProjectInput,
  scores: ComputedScores,
): string {
  const typeLabel = PROJECT_TYPE_LABELS[input.projectType];
  const place = [input.city, input.country].filter(Boolean).join("، ");
  const profitClause = scores.isProfitable
    ? `يحقّق صافي ربح شهري متوقع قدره ${formatCurrency(
        scores.monthlyProfit,
        input.currency,
      )}`
    : "لا يحقّق ربحًا شهريًا موجبًا وفق المدخلات الحالية، ما يستدعي إعادة ضبط التسعير أو التكاليف";

  const paybackClause = isFinite(scores.paybackPeriodMonths)
    ? `وتُقدَّر مدة استرداد رأس المال بنحو ${formatMonths(
        scores.paybackPeriodMonths,
      )}`
    : "ويتعذّر تقدير مدة استرداد رأس المال قبل تحقيق الربحية";

  return (
    `مشروع «${input.name}» مشروع ${typeLabel}${
      place ? ` في ${place}` : ""
    } يستهدف ${
      input.targetAudience.trim() || "شريحة عملاء محدّدة"
    }. ` +
    `وفق المدخلات، تبلغ درجة الجدوى ${scores.feasibilityScore}/100 ودرجة المخاطر ${scores.riskScore}/100. ` +
    `يُتوقّع إيراد شهري قدره ${formatCurrency(
      scores.monthlyRevenue,
      input.currency,
    )} والمشروع ${profitClause}، ${paybackClause}. ` +
    `يحتاج المشروع إلى رأس مال تشغيلي تقديري قدره ${formatCurrency(
      scores.requiredCapital,
      input.currency,
    )} للانطلاق بثبات.`
  );
}

/** الدالة الرئيسية: توليد التقرير الكامل من المدخلات */
export function generateReport(input: ProjectInput): ProjectReport {
  const scores = computeAll(input);
  const swot = buildSwot(input, scores);

  return {
    projectId: input.id,
    feasibilityScore: scores.feasibilityScore,
    riskScore: scores.riskScore,
    monthlyRevenue: scores.monthlyRevenue,
    monthlyProfit: scores.monthlyProfit,
    requiredCapital: scores.requiredCapital,
    breakEvenSales: scores.breakEvenSales,
    paybackPeriodMonths: scores.paybackPeriodMonths,
    isProfitable: scores.isProfitable,
    executiveSummary: buildExecutiveSummary(input, scores),
    swot,
    thirtyDayPlan: buildThirtyDayPlan(input),
    ninetyDayPlan: buildNinetyDayPlan(input, scores),
    marketingRecommendations: buildMarketingRecommendations(input),
    operationalRecommendations: buildOperationalRecommendations(input, scores),
    mistakesToAvoid: buildMistakes(input, scores),
    fundingReadiness: determineFundingReadiness(input, scores),
    generatedAt: new Date().toISOString(),
  };
}
