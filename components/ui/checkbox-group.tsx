"use client";

import * as React from "react";
import { Check, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

interface CheckboxGroupProps {
  options: string[];
  /** القيم المختارة من القائمة المعرّفة مسبقًا */
  selected: string[];
  onSelectedChange: (next: string[]) => void;
  /** قيمة مخصّصة يضيفها المستخدم */
  customValue: string;
  onCustomValueChange: (value: string) => void;
  customPlaceholder?: string;
  columns?: 2 | 3;
}

export function CheckboxGroup({
  options,
  selected,
  onSelectedChange,
  customValue,
  onCustomValueChange,
  customPlaceholder = "أضف عنصرًا مخصّصًا…",
  columns = 2,
}: CheckboxGroupProps) {
  const [draft, setDraft] = React.useState("");

  const toggle = (option: string) => {
    if (selected.includes(option)) {
      onSelectedChange(selected.filter((o) => o !== option));
    } else {
      onSelectedChange([...selected, option]);
    }
  };

  const addCustom = () => {
    const value = draft.trim();
    if (!value) return;
    onCustomValueChange(
      customValue ? `${customValue}، ${value}` : value,
    );
    setDraft("");
  };

  const customItems = customValue
    ? customValue.split("،").map((s) => s.trim()).filter(Boolean)
    : [];

  const removeCustom = (item: string) => {
    onCustomValueChange(customItems.filter((i) => i !== item).join("، "));
  };

  return (
    <div className="space-y-3">
      <div
        className={cn(
          "grid gap-2.5",
          columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2",
        )}
      >
        {options.map((option) => {
          const isActive = selected.includes(option);
          return (
            <button
              key={option}
              type="button"
              onClick={() => toggle(option)}
              aria-pressed={isActive}
              className={cn(
                "flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-start text-sm font-medium transition-all",
                isActive
                  ? "border-primary bg-primary/5 text-foreground shadow-sm"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              <span
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-transparent",
                )}
              >
                {isActive && <Check className="size-3.5" strokeWidth={3} />}
              </span>
              {option}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={customPlaceholder}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addCustom();
            }
          }}
        />
        <button
          type="button"
          onClick={addCustom}
          className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-lg bg-secondary px-4 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-secondary/80"
        >
          <Plus className="size-4" />
          إضافة
        </button>
      </div>

      {customItems.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {customItems.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-cyan/10 px-3 py-1 text-xs font-semibold text-brand-cyan"
            >
              {item}
              <button
                type="button"
                onClick={() => removeCustom(item)}
                className="transition-opacity hover:opacity-70"
                aria-label={`إزالة ${item}`}
              >
                <X className="size-3" strokeWidth={3} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
