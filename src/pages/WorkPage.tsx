import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import { useDocumentTitle, useProfile, useProjectGroups, type LocalProject } from "../lib/content";
import { useLang } from "../lib/i18n";

/** 전체 작업 목록 */
export default function WorkPage() {
  const { t } = useLang();
  useDocumentTitle(t("work_title"));
  const profile = useProfile();
  const projectGroups = useProjectGroups();

  return (
    <>
      <header className="page-head page-head--list">
        <h1>{t("work_title")}</h1>
        {profile.workNote ? <p className="page-head__lead">{profile.workNote}</p> : null}
        {profile.role ? <p className="hero__role">{profile.role}</p> : null}
      </header>

      {projectGroups.map((group) => (
        <section className="section" key={group.id} aria-labelledby={`group-${group.id}`}>
          <h2 className="section__title" id={`group-${group.id}`}>
            {group.label}
            <span className="section__count">{group.projects.length}</span>
          </h2>
          {group.id === "notes" ? (
            <ul className="notes">
              {group.projects.map((project) => (
                <li key={project.slug}>
                  <NoteRow project={project} />
                </li>
              ))}
            </ul>
          ) : (
            <ul className={`cards${group.id === "side" ? " cards--small" : ""}`}>
              {group.projects.map((project) => (
                <li key={project.slug}>
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  );
}

/** 공부 노트: 글 위주라서 이미지 없이 제목 · 날짜 · 태그만 */
function NoteRow({ project }: { project: LocalProject }) {
  const { t } = useLang();

  return (
    <Link to={`/projects/${project.slug}`} className="note-row">
      <span className="note-row__date num">{project.date ?? project.year}</span>
      <span className="note-row__main">
        <span className="note-row__title">
          {project.title}
          {project.draft ? <span className="badge">{t("draft")}</span> : null}
        </span>
        {project.summary ? <span className="note-row__summary">{project.summary}</span> : null}
      </span>
      {project.tags.length > 0 ? (
        <span className="note-row__tags">
          {project.tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </span>
      ) : null}
    </Link>
  );
}
