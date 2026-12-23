import type { MouseEvent, ReactNode } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Fig from "../components/Fig";
import PdfView from "../components/PdfView";
import VideoFig from "../components/VideoFig";
import { neighbors, useDocumentTitle, useProjects } from "../lib/content";
import { useLang } from "../lib/i18n";

export default function ProjectPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const projects = useProjects();
  const { t, categoryLabel } = useLang();
  const project = projects.find((p) => p.slug === slug);
  useDocumentTitle(project?.title);

  if (!project) {
    return (
      <div className="empty">
        <p>{t("not_found")}</p>
        <Link to="/">{t("to_list")}</Link>
      </div>
    );
  }

  const category = categoryLabel(project.category);
  const { prev, next } = neighbors(projects, project.slug);
  // 사이드 프로젝트와 노트는 이미지가 없어도 '이미지 준비 중' 자리를 만들지 않는다.
  const textOnly = project.category === "side" || project.category === "notes";

  // 본문의 [링크](#/projects/...)를 새로고침 없이 이동시킨다.
  const onProseClick = (event: MouseEvent<HTMLDivElement>) => {
    const href = (event.target as HTMLElement).closest("a")?.getAttribute("href");
    if (href?.startsWith("#/")) {
      event.preventDefault();
      navigate(href.slice(1));
    }
  };

  return (
    <article className="project">
      <header className="page-head">
        <Link to="/" className="back">
          {t("back")}
        </Link>
        <p className="page-head__eyebrow">
          {category}
          {project.draft ? <span className="badge">{t("draft_hidden")}</span> : null}
        </p>
        <h1>{project.title}</h1>
        {project.summary ? <p className="page-head__lead">{project.summary}</p> : null}
      </header>

      {project.cover || project.videos.length > 0 ? (
        <div className="project__cover">
          {project.cover ? <Fig figure={project.cover} alt={project.title} eager /> : null}
          {project.videos.map((video) => (
            <VideoFig key={video.src} video={video} title={project.title} />
          ))}
        </div>
      ) : null}

      <section className="section">
        <h2 className="section__title">{t("section_info")}</h2>
        <dl className="spec">
          <SpecRow label={t("spec_category")}>{category}</SpecRow>
          {project.type ? <SpecRow label={t("spec_type")}>{project.type}</SpecRow> : null}
          {project.date ? (
            <SpecRow label={t("spec_date")}>
              <span className="num">{project.date}</span>
            </SpecRow>
          ) : (
            <SpecRow label={t("spec_year")}>
              <span className="num">{project.year}</span>
            </SpecRow>
          )}
          {project.role ? <SpecRow label={t("spec_role")}>{project.role}</SpecRow> : null}
          {project.award ? (
            <SpecRow label={t("spec_award")}>
              <span className="accent">{project.award}</span>
            </SpecRow>
          ) : null}
          {project.tools.length > 0 ? (
            <SpecRow label={t("spec_tools")}>
              <span className="chips">
                {project.tools.map((tool) => (
                  <span key={tool} className="chip">
                    {tool}
                  </span>
                ))}
              </span>
            </SpecRow>
          ) : null}
          {project.tags.length > 0 ? (
            <SpecRow label={t("spec_tags")}>
              <span className="chips">
                {project.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </span>
            </SpecRow>
          ) : null}
          {project.links.length > 0 ? (
            <SpecRow label={t("spec_links")}>
              {project.links.map((link) => (
                <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="spec__link">
                  {link.label} ↗
                </a>
              ))}
            </SpecRow>
          ) : null}
        </dl>
      </section>

      {project.html ? (
        <section className="section">
          <h2 className="section__title">{t("section_desc")}</h2>
          <div>
            {project.translated ? null : <p className="note">{t("machine_note")}</p>}
          <div className="prose" onClick={onProseClick} dangerouslySetInnerHTML={{ __html: project.html }} />
          </div>
        </section>
      ) : null}

      {project.pdfs.length > 0 ? (
        <section className="section">
          <h2 className="section__title">{t("section_pdf")}</h2>
          <div className="figs">
            {project.pdfs.map((pdf) => (
              <PdfView key={pdf.name} pdf={pdf} title={project.title} />
            ))}
          </div>
        </section>
      ) : null}

      {project.figures.length > 0 || (!project.cover && !textOnly) ? (
        <section className="section">
          <h2 className="section__title">{t("section_images")}</h2>
          <div className="figs">
            {project.figures.map((figure) => (
              <Fig key={figure.name} figure={figure} alt={project.title} />
            ))}
            {!project.cover && !textOnly && project.figures.length === 0 ? <Fig alt={project.title} /> : null}
          </div>
        </section>
      ) : null}

      <nav className="pager" aria-label={t("pager_label")}>
        {prev ? (
          <Link to={`/projects/${prev.slug}`} className="pager__prev">
            <small>{t("prev")}</small>
            <span>{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/projects/${next.slug}`} className="pager__next">
            <small>{t("next")}</small>
            <span>{next.title}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}

function SpecRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
