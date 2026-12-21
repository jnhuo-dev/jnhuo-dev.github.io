import { Link } from "react-router-dom";
import { useDocumentTitle, useProfile, useProjectGroups, type LocalProject } from "../lib/content";
import { useLang } from "../lib/i18n";

export default function IndexPage() {
  useDocumentTitle();
  const profile = useProfile();
  const projectGroups = useProjectGroups();

  return (
    <>
      <section className="hero">
        {profile.intro ? <p className="hero__text">{profile.intro}</p> : null}
        {profile.role ? <p className="hero__role">{profile.role}</p> : null}
      </section>

      {projectGroups.map((group) => (
        <section className="section" key={group.id} aria-labelledby={`group-${group.id}`}>
          <h2 className="section__title" id={`group-${group.id}`}>
            {group.label}
            <span className="section__count">{group.projects.length}</span>
          </h2>
          <ul className="cards">
            {group.projects.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

function ProjectCard({ project }: { project: LocalProject }) {
  const { t } = useLang();

  return (
    <Link to={`/projects/${project.slug}`} className="card">
      <div className="card__image">
        {project.cover ? (
          <img src={project.cover.src} alt="" loading="lazy" decoding="async" />
        ) : (
          <div className="placeholder">
            <span>{t("image_pending")}</span>
          </div>
        )}
      </div>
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
