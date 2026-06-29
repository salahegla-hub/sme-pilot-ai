import type { SavedProject } from "@/types/project";

// ============================================================
// طبقة التخزين — حاليًا LocalStorage.
// كل دوال الوصول للتخزين معزولة هنا، لتسهيل استبدالها لاحقًا
// بـ Supabase أو Prisma دون تعديل بقية التطبيق.
// ============================================================

const STORAGE_KEY = "sme-pilot-ai:projects:v1";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

/** قراءة كل المشاريع المحفوظة */
export function loadProjects(): SavedProject[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedProject[]) : [];
  } catch {
    return [];
  }
}

/** كتابة كامل قائمة المشاريع */
export function persistProjects(projects: SavedProject[]): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch {
    // قد تمتلئ مساحة التخزين؛ نتجاهل بهدوء في هذه النسخة
  }
}

/** إضافة أو تحديث مشروع (حسب المعرّف) */
export function upsertProject(project: SavedProject): SavedProject[] {
  const projects = loadProjects();
  const idx = projects.findIndex((p) => p.input.id === project.input.id);
  if (idx >= 0) {
    projects[idx] = project;
  } else {
    projects.unshift(project);
  }
  persistProjects(projects);
  return projects;
}

/** حذف مشروع بالمعرّف */
export function removeProject(id: string): SavedProject[] {
  const projects = loadProjects().filter((p) => p.input.id !== id);
  persistProjects(projects);
  return projects;
}

/** جلب مشروع واحد بالمعرّف */
export function getProject(id: string): SavedProject | undefined {
  return loadProjects().find((p) => p.input.id === id);
}
