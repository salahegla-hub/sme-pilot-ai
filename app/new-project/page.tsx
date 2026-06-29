"use client";

import { AppShell } from "@/components/layout/AppShell";
import { ProjectWizard } from "@/components/project/ProjectWizard";

export default function NewProjectPage() {
  return (
    <AppShell
      title="مشروع جديد"
      description="أدخل بيانات مشروعك عبر الخطوات الخمس لإنشاء تقرير الجدوى الذكي."
    >
      <ProjectWizard />
    </AppShell>
  );
}
