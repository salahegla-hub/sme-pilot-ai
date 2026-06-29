import Link from "next/link";
import {
  Plane,
  ArrowLeft,
  Calculator,
  ShieldAlert,
  Gauge,
  Map as MapIcon,
  Wallet,
  GitCompareArrows,
  Sparkles,
  Lightbulb,
  FileBarChart,
  Rocket,
  Check,
  Coffee,
  ShoppingBag,
  MonitorSmartphone,
  TrendingUp,
  Clock,
  Star,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { ScoreCircle } from "@/components/report/ScoreCircle";
import { Reveal } from "@/components/marketing/Reveal";
import { cn } from "@/lib/utils";

// ============================================================
// بيانات أقسام الصفحة
// ============================================================

const FEATURES = [
  {
    icon: Calculator,
    title: "تحليل مالي فوري",
    desc: "الإيرادات، المصاريف، صافي الربح، نقطة التعادل، ومدة استرداد رأس المال تُحسب آليًا من مدخلاتك.",
  },
  {
    icon: Gauge,
    title: "درجة جدوى من 100",
    desc: "مؤشّر مركّب يوازن بين الربحية والطلب والتمايز ليمنحك قراءة سريعة لجدّية الفكرة.",
  },
  {
    icon: ShieldAlert,
    title: "قياس المخاطر",
    desc: "نرصد فجوة رأس المال وكثافة المنافسة وهشاشة المرحلة، ونترجمها إلى درجة مخاطر واضحة.",
  },
  {
    icon: MapIcon,
    title: "خطة تنفيذ عملية",
    desc: "خارطة طريق لأول 30 و90 يومًا بخطوات مرتّبة قابلة للتطبيق منذ اليوم الأول.",
  },
  {
    icon: FileBarChart,
    title: "تحليل SWOT وتوصيات",
    desc: "نقاط قوة وضعف وفرص وتهديدات، مع توصيات تسويقية وتشغيلية وأخطاء يجب تجنّبها.",
  },
  {
    icon: Wallet,
    title: "جاهزية التمويل",
    desc: "تقدير صريح لمدى جاهزية مشروعك لمخاطبة الممولين، مع ما ينقصه للوصول إلى الجاهزية الكاملة.",
  },
];

const STEPS = [
  {
    icon: Lightbulb,
    title: "أدخل فكرتك",
    desc: "عبر معالج من خمس خطوات: المشروع، السوق، مصادر الدخل، التكاليف، ومرحلة التنفيذ.",
  },
  {
    icon: Sparkles,
    title: "حلّل آليًا",
    desc: "نُحوّل مدخلاتك إلى مؤشّرات مالية ودرجات جدوى ومخاطر وتحليل متكامل خلال ثوانٍ.",
  },
  {
    icon: FileBarChart,
    title: "احصل على تقريرك",
    desc: "تقرير احترافي قابل للحفظ والتصدير PDF، جاهز للعرض على شريك أو مستثمر.",
  },
];

const EXAMPLES = [
  {
    icon: Coffee,
    tag: "مطاعم ومقاهي",
    title: "مقهى مختص",
    desc: "نموذج إيرادات يعتمد على المبيعات المباشرة والاشتراكات الشهرية لعملاء الولاء.",
    score: 82,
    risk: 34,
    accent: "from-amber-400/20 to-orange-500/10",
  },
  {
    icon: ShoppingBag,
    tag: "تجارة إلكترونية",
    title: "متجر منتجات محلية",
    desc: "بيع مباشر عبر الإنترنت مع رسوم توصيل، واعتماد على التسويق الرقمي للنمو.",
    score: 74,
    risk: 41,
    accent: "from-cyan-400/20 to-blue-500/10",
  },
  {
    icon: MonitorSmartphone,
    tag: "تقني",
    title: "تطبيق خدمات اشتراكية",
    desc: "إيراد متكرّر عبر الاشتراكات الشهرية مع تكلفة تأسيس أعلى وتمايز تقني واضح.",
    score: 69,
    risk: 48,
    accent: "from-violet-400/20 to-indigo-500/10",
  },
];

const PRICING = [
  {
    name: "المجاني",
    price: "0",
    period: "للأبد",
    desc: "ابدأ بتقييم أفكارك الأولى دون أي تكلفة.",
    features: [
      "مشروع واحد محفوظ",
      "تقرير جدوى كامل",
      "تحليل SWOT وخطة 30 يومًا",
      "تصدير PDF",
    ],
    cta: "ابدأ مجانًا",
    href: "/new-project",
    highlighted: false,
  },
  {
    name: "الاحترافي",
    price: "19",
    period: "شهريًا",
    desc: "للمؤسّسين الجادّين الذين يقيّمون أكثر من فكرة.",
    features: [
      "مشاريع غير محدودة",
      "مقارنة بين المشاريع",
      "خطة 30 و90 يومًا",
      "توصيات تسويقية وتشغيلية موسّعة",
      "أولوية في الميزات الجديدة",
    ],
    cta: "جرّب الاحترافي",
    href: "/new-project",
    highlighted: true,
  },
  {
    name: "الأعمال",
    price: "حسب الطلب",
    period: "",
    desc: "لحاضنات الأعمال والجهات الداعمة وفِرَق الاستثمار.",
    features: [
      "كل مزايا الاحترافي",
      "حسابات متعدّدة للفريق",
      "هوية مخصّصة على التقارير",
      "تكامل لاحق مع قواعد البيانات",
      "دعم مخصّص",
    ],
    cta: "تواصل معنا",
    href: "/new-project",
    highlighted: false,
  },
];

// ============================================================
// الصفحة الرئيسية
// ============================================================

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-ink text-white">
      {/* ===================== شريط التنقّل ===================== */}
      <header className="absolute inset-x-0 top-0 z-30">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient shadow-glow">
              <Plane className="h-5 w-5 -rotate-45 text-white" />
            </span>
            <span className="text-lg font-bold tracking-tight">
              SME Pilot <span className="text-brand-cyan">AI</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#features" className="transition hover:text-white">
              المميزات
            </a>
            <a href="#how" className="transition hover:text-white">
              كيف يعمل
            </a>
            <a href="#examples" className="transition hover:text-white">
              أمثلة
            </a>
            <a href="#pricing" className="transition hover:text-white">
              الأسعار
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/dashboard"
              className="hidden text-sm font-medium text-slate-200 transition hover:text-white sm:inline-flex"
            >
              لوحة التحكم
            </Link>
            <Link
              href="/new-project"
              className={cn(
                buttonVariants({ variant: "brand", size: "sm" }),
                "shadow-glow"
              )}
            >
              ابدأ الآن
            </Link>
          </div>
        </nav>
      </header>

      {/* ===================== الهيرو ===================== */}
      <section className="relative overflow-hidden bg-ink-gradient">
        <div className="absolute inset-0 bg-grid-faint opacity-70" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:pb-28">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            {/* النص */}
            <div className="text-center lg:text-right">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-200 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-brand-cyan" />
                منصّة دراسات الجدوى الذكية للمشاريع الصغيرة والمتوسطة
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.15] sm:text-5xl lg:text-6xl">
                مديرك الذكي للمشاريع
                <br />
                <span className="text-brand-gradient">الصغيرة والمتوسطة</span>
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0">
                حلّل فكرتك، احسب التكاليف، اكتشف المخاطر، واحصل على خطة تنفيذ خلال
                دقائق — في تقرير احترافي جاهز للعرض على مستثمر أو عميل.
              </p>

              <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <Link
                  href="/new-project"
                  className={cn(
                    buttonVariants({ variant: "brand", size: "lg" }),
                    "group w-full shadow-glow sm:w-auto"
                  )}
                >
                  ابدأ الآن مجانًا
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                </Link>
                <Link
                  href="/dashboard"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "w-full border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white sm:w-auto"
                  )}
                >
                  استعرض لوحة التحكم
                </Link>
              </div>

              <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 text-center lg:mx-0 lg:text-right">
                {[
                  { v: "5 خطوات", l: "لإنشاء التقرير" },
                  { v: "20+ مؤشّرًا", l: "تحليليًا وماليًا" },
                  { v: "دقائق", l: "بدل أسابيع" },
                ].map((s) => (
                  <div key={s.l}>
                    <dt className="text-xl font-bold text-white sm:text-2xl">
                      {s.v}
                    </dt>
                    <dd className="mt-1 text-xs text-slate-400">{s.l}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* لوحة القيادة التوضيحية */}
            <Reveal className="relative">
              <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-brand-gradient opacity-20 blur-2xl" />
              <div className="relative rounded-3xl border border-white/10 bg-slate-900/70 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-gradient">
                      <Coffee className="h-4 w-4 text-white" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">مقهى مختص</p>
                      <p className="text-[11px] text-slate-400">تقرير الجدوى الذكي</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    جاهز جزئيًا
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 py-5">
                  <div className="flex flex-col items-center rounded-2xl bg-white/5 p-3">
                    <ScoreCircle value={82} label="الجدوى" size={120} />
                  </div>
                  <div className="flex flex-col items-center rounded-2xl bg-white/5 p-3">
                    <ScoreCircle value={34} label="المخاطر" invert size={120} />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { l: "الإيراد/شهر", v: "٤٢٬٠٠٠", c: "text-cyan-300" },
                    { l: "صافي الربح", v: "١٣٬٥٠٠", c: "text-emerald-300" },
                    { l: "الاسترداد", v: "‏٩ أشهر", c: "text-blue-300" },
                  ].map((m) => (
                    <div
                      key={m.l}
                      className="rounded-xl border border-white/5 bg-slate-950/40 p-3 text-center"
                    >
                      <p className="text-[10px] text-slate-400">{m.l}</p>
                      <p className={cn("mt-1 text-sm font-bold tabular-nums", m.c)}>
                        {m.v}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* فاصل منحنٍ نحو القسم الفاتح */}
        <div className="h-16 w-full bg-gradient-to-b from-transparent to-slate-50" />
      </section>

      {/* ===================== المميزات ===================== */}
      <section id="features" className="bg-slate-50 py-20 text-brand-slate sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold text-brand-blue">
              لماذا SME Pilot AI
            </span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              كل ما تحتاجه لتقييم فكرتك في مكان واحد
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              لا حاجة لجداول معقّدة أو استشارات مكلفة؛ أدخل بياناتك ودَع المنصّة
              تتولّى التحليل المالي والاستراتيجي كاملًا.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 60}>
                <div className="group h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-blue/10 text-brand-blue transition group-hover:bg-brand-gradient group-hover:text-white">
                    <f.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-brand-slate">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {f.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== كيف يعمل ===================== */}
      <section id="how" className="bg-white py-20 text-brand-slate sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold text-brand-blue">
              ثلاث خطوات بسيطة
            </span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              كيف يعمل التطبيق
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              من فكرة في ذهنك إلى تقرير متكامل بين يديك في أقل من خمس دقائق.
            </p>
          </Reveal>

          <div className="relative mt-16 grid gap-8 md:grid-cols-3">
            {/* خط الربط */}
            <div
              className="absolute right-[16%] left-[16%] top-9 hidden h-px bg-gradient-to-l from-brand-blue/10 via-brand-cyan/40 to-brand-blue/10 md:block"
              aria-hidden
            />
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 90} className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center">
                  <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                    <s.icon className="h-7 w-7" />
                    <span className="absolute -top-2 -left-2 grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-brand-slate text-xs font-bold text-white">
                      {i + 1}
                    </span>
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-brand-slate">
                  {s.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-600">
                  {s.desc}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 text-center">
            <Link
              href="/new-project"
              className={cn(buttonVariants({ variant: "brand", size: "lg" }), "shadow-soft")}
            >
              <Rocket className="h-4 w-4" />
              جرّب الآن
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===================== أمثلة لمشاريع ===================== */}
      <section id="examples" className="bg-slate-50 py-20 text-brand-slate sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold text-brand-blue">
              نماذج واقعية
            </span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              أمثلة لمشاريع جرى تحليلها
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              لمحة عن نوعية المخرجات التي يقدّمها التقرير عبر قطاعات مختلفة.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {EXAMPLES.map((e, i) => (
              <Reveal key={e.title} delay={i * 70}>
                <div className="group h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <div className={cn("relative h-28 bg-gradient-to-bl", e.accent)}>
                    <div className="absolute inset-0 bg-grid-faint opacity-40" />
                    <span className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-xl bg-white/90 text-brand-slate shadow-soft">
                      <e.icon className="h-6 w-6" />
                    </span>
                    <span className="absolute bottom-4 right-5 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-brand-slate">
                      {e.tag}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-brand-slate">{e.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {e.desc}
                    </p>
                    <div className="mt-5 flex items-center gap-3">
                      <div className="flex-1 rounded-xl bg-emerald-50 px-3 py-2.5 text-center">
                        <p className="text-[11px] text-emerald-700">الجدوى</p>
                        <p className="text-lg font-bold text-emerald-600 tabular-nums">
                          {e.score}
                        </p>
                      </div>
                      <div className="flex-1 rounded-xl bg-amber-50 px-3 py-2.5 text-center">
                        <p className="text-[11px] text-amber-700">المخاطر</p>
                        <p className="text-lg font-bold text-amber-600 tabular-nums">
                          {e.risk}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== الأسعار ===================== */}
      <section id="pricing" className="bg-white py-20 text-brand-slate sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold text-brand-blue">
              خطط مرنة
            </span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              أسعار تناسب كل مرحلة
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              ابدأ مجانًا وترقَّ حين تحتاج إلى تقييم مشاريع أكثر ومقارنتها.
            </p>
          </Reveal>

          <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
            {PRICING.map((p, i) => (
              <Reveal key={p.name} delay={i * 70} className="h-full">
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-2xl border p-7 transition duration-300",
                    p.highlighted
                      ? "border-brand-blue bg-brand-ink text-white shadow-glow lg:-translate-y-3"
                      : "border-slate-200/80 bg-white text-brand-slate shadow-soft hover:-translate-y-1 hover:shadow-lift"
                  )}
                >
                  {p.highlighted && (
                    <span className="absolute -top-3 right-7 inline-flex items-center gap-1 rounded-full bg-brand-gradient px-3 py-1 text-xs font-semibold text-white shadow-glow">
                      <Star className="h-3 w-3" />
                      الأكثر اختيارًا
                    </span>
                  )}
                  <h3 className="text-lg font-bold">{p.name}</h3>
                  <p
                    className={cn(
                      "mt-1 text-sm",
                      p.highlighted ? "text-slate-300" : "text-slate-600"
                    )}
                  >
                    {p.desc}
                  </p>
                  <div className="mt-5 flex items-end gap-1.5">
                    <span className="text-4xl font-extrabold tabular-nums">
                      {p.price === "حسب الطلب" ? p.price : `$${p.price}`}
                    </span>
                    {p.period && (
                      <span
                        className={cn(
                          "mb-1 text-sm",
                          p.highlighted ? "text-slate-400" : "text-slate-500"
                        )}
                      >
                        / {p.period}
                      </span>
                    )}
                  </div>

                  <ul className="mt-6 space-y-3 text-sm">
                    {p.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span
                          className={cn(
                            "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full",
                            p.highlighted
                              ? "bg-brand-cyan/20 text-brand-cyan"
                              : "bg-emerald-100 text-emerald-600"
                          )}
                        >
                          <Check className="h-3 w-3" />
                        </span>
                        <span
                          className={p.highlighted ? "text-slate-200" : "text-slate-700"}
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={p.href}
                    className={cn(
                      buttonVariants({
                        variant: p.highlighted ? "brand" : "outline",
                        size: "lg",
                      }),
                      "mt-8 w-full",
                      p.highlighted && "shadow-glow"
                    )}
                  >
                    {p.cta}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== نداء ختامي ===================== */}
      <section className="relative overflow-hidden bg-ink-gradient py-20 sm:py-24">
        <div className="absolute inset-0 bg-grid-faint opacity-60" aria-hidden />
        <Reveal className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            حوّل فكرتك إلى مشروع قابل للتنفيذ
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            ابدأ الآن واحصل على تقرير جدوى متكامل خلال دقائق — مجانًا وبلا أي
            التزام.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/new-project"
              className={cn(
                buttonVariants({ variant: "brand", size: "lg" }),
                "group w-full shadow-glow sm:w-auto"
              )}
            >
              أنشئ تقريرك الأول
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </Link>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <TrendingUp className="h-4 w-4 text-brand-cyan" />
              لا يتطلّب بطاقة ائتمان
            </div>
          </div>
        </Reveal>
      </section>

      {/* ===================== التذييل ===================== */}
      <footer className="border-t border-white/5 bg-brand-ink py-12 text-slate-400">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
            <div className="max-w-sm text-center md:text-right">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient">
                  <Plane className="h-4 w-4 -rotate-45 text-white" />
                </span>
                <span className="text-base font-bold text-white">
                  SME Pilot <span className="text-brand-cyan">AI</span>
                </span>
              </Link>
              <p className="mt-4 text-sm leading-relaxed">
                منصّة ذكية لتقييم المشاريع الصغيرة والمتوسطة وإعداد دراسات الجدوى
                وخطط التنفيذ وقياس جاهزية التمويل.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-14 gap-y-6 text-sm sm:grid-cols-3">
              <div>
                <p className="font-semibold text-white">المنتج</p>
                <ul className="mt-3 space-y-2">
                  <li>
                    <a href="#features" className="transition hover:text-white">
                      المميزات
                    </a>
                  </li>
                  <li>
                    <a href="#pricing" className="transition hover:text-white">
                      الأسعار
                    </a>
                  </li>
                  <li>
                    <Link href="/new-project" className="transition hover:text-white">
                      مشروع جديد
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-white">الأدوات</p>
                <ul className="mt-3 space-y-2">
                  <li>
                    <Link href="/dashboard" className="transition hover:text-white">
                      لوحة التحكم
                    </Link>
                  </li>
                  <li>
                    <Link href="/compare" className="transition hover:text-white">
                      مقارنة المشاريع
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-white">عن المنصّة</p>
                <ul className="mt-3 space-y-2">
                  <li className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    نسخة تجريبية MVP
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/5 pt-6 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} SME Pilot AI — جميع الحقوق محفوظة.
          </div>
        </div>
      </footer>
    </div>
  );
}
