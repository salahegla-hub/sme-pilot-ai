import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** دمج أصناف Tailwind بأمان */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** تنسيق مبلغ مالي بصيغة عربية مع رمز العملة */
export function formatCurrency(value: number, currency = "USD"): string {
  if (!isFinite(value)) return "—";
  const rounded = Math.round(value);
  const formatted = new Intl.NumberFormat("ar", {
    maximumFractionDigits: 0,
  }).format(rounded);
  return `${formatted} ${currency}`;
}

/** تنسيق رقم عام */
export function formatNumber(value: number, digits = 0): string {
  if (!isFinite(value)) return "—";
  return new Intl.NumberFormat("ar", {
    maximumFractionDigits: digits,
    minimumFractionDigits: 0,
  }).format(value);
}

/** تنسيق المدة بالأشهر إلى صيغة مقروءة */
export function formatMonths(value: number): string {
  if (!isFinite(value) || value <= 0) return "غير محدّد";
  const months = Math.ceil(value);
  if (months < 12) return `${formatNumber(months)} شهر`;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  const yPart = `${formatNumber(years)} سنة`;
  return rem === 0 ? yPart : `${yPart} و${formatNumber(rem)} شهر`;
}

/** تنسيق التاريخ بالعربية */
export function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("ar", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

/** توليد معرّف فريد بسيط */
export function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

/** تقييد قيمة ضمن مجال */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
