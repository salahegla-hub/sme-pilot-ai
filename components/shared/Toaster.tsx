"use client";

import * as React from "react";
import { create } from "zustand";
import { CheckCircle2, Info, AlertTriangle, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastTone = "success" | "info" | "error";

interface Toast {
  id: string;
  message: string;
  tone: ToastTone;
}

interface ToastState {
  toasts: Toast[];
  push: (message: string, tone?: ToastTone) => void;
  dismiss: (id: string) => void;
}

const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (message, tone = "success") => {
    const id = Math.random().toString(36).slice(2);
    set((s) => ({ toasts: [...s.toasts, { id, message, tone }] }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
    }, 3200);
  },
  dismiss: (id) =>
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

/** hook للاستخدام داخل المكوّنات: toast("تم الحفظ", "success") */
export function useToast() {
  return useToastStore((s) => s.push);
}

const TONE_META: Record<
  ToastTone,
  { icon: React.ElementType; className: string }
> = {
  success: { icon: CheckCircle2, className: "text-brand-green" },
  info: { icon: Info, className: "text-brand-blue" },
  error: { icon: AlertTriangle, className: "text-destructive" },
};

export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  return (
    <div className="pointer-events-none fixed bottom-5 start-1/2 z-[100] flex w-full max-w-sm -translate-x-1/2 flex-col gap-2 px-4 rtl:translate-x-1/2">
      {toasts.map((t) => {
        const { icon: Icon, className } = TONE_META[t.tone];
        return (
          <div
            key={t.id}
            className="pointer-events-auto flex animate-fade-up items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-lift"
          >
            <Icon className={cn("size-5 shrink-0", className)} />
            <p className="flex-1 text-sm font-medium text-foreground">
              {t.message}
            </p>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="إغلاق"
            >
              <X className="size-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
