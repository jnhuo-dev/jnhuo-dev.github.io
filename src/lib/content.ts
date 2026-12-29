import { useEffect, useMemo } from "react";
import { categories, profile as rawProfile, projects as rawProjects } from "virtual:content";
import { localizeProfile, localizeProject, useLang, type StringKey } from "./i18n";

/** 상단 메뉴 */
export const navItems: { path: string; key: StringKey }[] = [
  { path: "/", key: "nav_home" },
  { path: "/work", key: "nav_work" },
  { path: "/profile", key: "nav_profile" },
  { path: "/contact", key: "nav_contact" },
];

/** 지금 언어로 바꾼 작업 목록 */
export function useProjects() {
  const { lang } = useLang();
  return useMemo(() => rawProjects.map((project) => localizeProject(project, lang)), [lang]);
}

export type LocalProject = ReturnType<typeof useProjects>[number];

export function useProjectGroups() {
  const projects = useProjects();
  const { categoryLabel } = useLang();
  return categories
    .map((category) => ({
      ...category,
      label: categoryLabel(category.id),
      projects: projects.filter((p) => p.category === category.id),
    }))
    .filter((group) => group.projects.length > 0);
}

/** 홈에 거는 작업. featured 숫자 순서대로 */
export function useFeaturedProjects() {
  const projects = useProjects();
  return useMemo(
    () => projects.filter((p) => p.featured !== undefined).sort((a, b) => a.featured! - b.featured!),
    [projects],
  );
}

export function useProfile() {
  const { lang } = useLang();
  return useMemo(() => localizeProfile(rawProfile, lang), [lang]);
}

export function neighbors(projects: LocalProject[], slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  return { prev: projects[index - 1], next: projects[index + 1] };
}

export function useDocumentTitle(title?: string) {
  const profile = useProfile();
  useEffect(() => {
    document.title = title ? `${title} — ${profile.name}` : `${profile.name} | ${profile.role ?? "Portfolio"}`;
  }, [title, profile]);
}
