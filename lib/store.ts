"use client";

import { create } from "zustand";
import type { ProjectInput, SavedProject } from "@/types/project";
import { generateReport } from "@/lib/report-generator";
import {
  getProject as storageGetProject,
  loadProjects,
  removeProject as storageRemoveProject,
  upsertProject,
} from "@/lib/storage";

// ============================================================
// متجر الحالة (Zustand)
// يعتمد على lib/storage كطبقة تخزين، ويُحمّل البيانات على العميل فقط
// لتفادي اختلاف التصيير بين الخادم والمتصفّح (hydration mismatch).
// ============================================================

interface ProjectsState {
  projects: SavedProject[];
  hydrated: boolean;

  hydrate: () => void;
  /** يولّد التقرير ويحفظ المشروع، ويُعيد المعرّف */
  saveProject: (input: ProjectInput) => string;
  deleteProject: (id: string) => void;
  getProject: (id: string) => SavedProject | undefined;
}

export const useProjectsStore = create<ProjectsState>((set, get) => ({
  projects: [],
  hydrated: false,

  hydrate: () => {
    if (get().hydrated) return;
    set({ projects: loadProjects(), hydrated: true });
  },

  saveProject: (input) => {
    const report = generateReport(input);
    const saved: SavedProject = { input, report };
    const projects = upsertProject(saved);
    set({ projects });
    return input.id;
  },

  deleteProject: (id) => {
    const projects = storageRemoveProject(id);
    set({ projects });
  },

  getProject: (id) => {
    // نفضّل القراءة من التخزين لضمان التزامن حتى قبل الـ hydrate الكامل
    return storageGetProject(id) ?? get().projects.find((p) => p.input.id === id);
  },
}));
