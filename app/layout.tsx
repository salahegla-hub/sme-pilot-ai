import type { Metadata, Viewport } from "next";
import { Cairo, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/shared/Toaster";

// خط العناوين
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

// خط المتن
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SME Pilot AI — حوّل فكرتك إلى مشروع قابل للتنفيذ",
    template: "%s · SME Pilot AI",
  },
  description:
    "منصّة ذكية تساعد أصحاب المشاريع الصغيرة والمتوسطة على تقييم أفكارهم، إنشاء دراسة جدوى، تحليل التكاليف والإيرادات، قياس المخاطر، وتجهيز خطة تنفيذ وجاهزية للتمويل.",
  keywords: [
    "دراسة جدوى",
    "المشاريع الصغيرة والمتوسطة",
    "تمويل المشاريع",
    "ريادة الأعمال",
    "SME",
    "feasibility study",
  ],
  authors: [{ name: "SME Pilot AI" }],
  openGraph: {
    title: "SME Pilot AI — مديرك الذكي للمشاريع الصغيرة والمتوسطة",
    description:
      "حلّل فكرتك، احسب التكاليف، اكتشف المخاطر، واحصل على خطة تنفيذ خلال دقائق.",
    type: "website",
    locale: "ar_AR",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F172A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${plexArabic.variable}`}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
