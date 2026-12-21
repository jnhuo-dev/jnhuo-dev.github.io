import { useEffect } from "react";
import { categories, profile, projects, type Project } from "virtual:content";

export { categories, profile, projects } from "virtual:content";

/** 상단 메뉴 */
export const navItems = [
  { path: "/", label: "작업" },
  { path: "/profile", label: "소개" },
  { path: "/contact", label: "연락" },
];

export const projectGroups = categories
  .map((category) => ({ ...category, projects: projects.filter((p) => p.category === category.id) }))
  .filter((group) => group.projects.length > 0);

export const categoryOf = (project: Project) => categories.find((c) => c.id === project.category)!;

export const findProject = (slug?: string) => projects.find((p) => p.slug === slug);

export function neighbors(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  return { prev: projects[index - 1], next: projects[index + 1] };
}

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${profile.name}` : `${profile.name} | ${profile.role ?? "Portfolio"}`;
  }, [title]);
}
