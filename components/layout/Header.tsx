"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface HeaderProps {
  title: string;
  description?: string;
  onMenuClick: () => void;
}

export function Header({ title, description, onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-background/80 px-4 backdrop-blur-md sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex size-9 items-center justify-center rounded-lg border border-border text-foreground lg:hidden"
          aria-label="فتح القائمة"
        >
          <Menu className="size-5" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate font-display text-lg font-bold text-foreground">
            {title}
          </h1>
          {description && (
            <p className="truncate text-xs text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </div>

      <Link
        href="/new-project"
        className={cn(
          buttonVariants({ variant: "brand", size: "sm" }),
          "hidden sm:inline-flex",
        )}
      >
        <PlusCircle className="size-4" />
        مشروع جديد
      </Link>
    </header>
  );
}
