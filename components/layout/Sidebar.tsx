"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PlusCircle,
  GitCompareArrows,
  Home,
  Plane,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/dashboard", label: "لوحة التحكّم", icon: LayoutDashboard },
  { href: "/new-project", label: "مشروع جديد", icon: PlusCircle },
  { href: "/compare", label: "مقارنة المشاريع", icon: GitCompareArrows },
  { href: "/", label: "الصفحة الرئيسية", icon: Home },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* غطاء للموبايل */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-brand-ink/50 backdrop-blur-sm transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
        aria-hidden
      />

      <aside
        className={cn(
          "fixed inset-y-0 z-50 flex w-72 flex-col border-s border-border bg-card transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0",
          // في RTL الشريط على اليمين
          "end-0",
          open ? "translate-x-0" : "translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-5">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-brand-gradient text-white shadow-lift">
              <Plane className="size-5 -rotate-45" />
            </span>
            <span className="font-display text-lg font-extrabold text-foreground">
              SME Pilot
              <span className="text-brand-blue"> AI</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="text-muted-foreground lg:hidden"
            aria-label="إغلاق القائمة"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 p-4">
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors",
                  active
                    ? "bg-brand-gradient text-white shadow-lift"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="size-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="m-4 rounded-xl border border-border bg-muted/50 p-4">
          <p className="text-xs font-semibold text-foreground">
            حوّل فكرتك إلى مشروع قابل للتنفيذ
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            أدخل بيانات مشروعك واحصل على تقرير جدوى متكامل خلال دقائق.
          </p>
        </div>
      </aside>
    </>
  );
}
