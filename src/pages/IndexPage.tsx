import { Link } from "react-router-dom";
import { useDocumentTitle, useFeaturedProjects, useProfile, useProjectGroups, type LocalProject } from "../lib/content";
import { useLang } from "../lib/i18n";

export default function IndexPage() {
  useDocumentTitle();
  const profile = useProfile();
  const featured = useFeaturedProjects();
  const projectGroups = useProjectGroups();
  const { t } = useLang();

  return (
    <>
      <section className="hero">
        {profile.intro ? <p className="hero__text">{profile.intro}</p> : null}
        {profile.role ? <p className="hero__role">{profile.role}</p> : null}
      </section>

      {featured.length > 0 ? (
        <section className="section" aria-labelledby="featured">
          <h2 className="section__title" id="featured">
            {t("featured")}
          </h2>
          <ul className="featured">
            {featured.map((project) => (
              <li key={project.slug}>
                <FeaturedRow project={project} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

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

/** 대표작: 처음 온 사람이 무엇을 봐야 하는지 바로 알 수 있게, 이미지 옆에 핵심을 적는다 */
function FeaturedRow({ project }: { project: LocalProject }) {
  const text = project.featuredText ?? project.summary;

  return (
    <Link to={`/projects/${project.slug}`} className="featured-row">
      {project.cover ? (
        <div className="featured-row__image">
          <img src={project.cover.src} alt="" decoding="async" />
        </div>
      ) : null}
      <div className="featured-row__body">
        {project.featuredLabel ? <p className="featured-row__label">{project.featuredLabel}</p> : null}
        <h3 className="featured-row__title">{project.title}</h3>
        {text ? <p className="featured-row__text">{text}</p> : null}
      </div>
    </Link>
  );
}

function ProjectCard({ project }: { project: LocalProject }) {
  const { t } = useLang();
  // 사이드 프로젝트는 이미지가 없으면 글만 있는 카드로
  const noImage = project.category === "side" && !project.cover;

  return (
    <Link to={`/projects/${project.slug}`} className={`card${noImage ? " card--text" : ""}`}>
      {noImage ? null : (
        <div className="card__image">
          {project.cover ? (
            <img src={project.cover.src} alt="" loading="lazy" decoding="async" />
          ) : (
            <div className="placeholder">
              <span>{t("image_pending")}</span>
            </div>
          )}
        </div>
      )}
      <div className="card__body">
        <h3 className="card__title">
          {project.title}
          {project.draft ? <span className="badge">{t("draft")}</span> : null}
        </h3>
        {project.summary ? <p className="card__summary">{project.summary}</p> : null}
        <p className="card__meta">
          {project.type ? <span>{project.type}</span> : null}
          <span className="num">{project.year}</span>
        </p>
        {project.award ? <p className="card__award">{project.award}</p> : null}
      </div>
    </Link>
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
