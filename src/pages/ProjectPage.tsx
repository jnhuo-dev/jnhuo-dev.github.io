import type { MouseEvent, ReactNode } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Fig from "../components/Fig";
import VideoFig from "../components/VideoFig";
import { categoryOf, findProject, neighbors, useDocumentTitle } from "../lib/content";

export default function ProjectPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = findProject(slug);
  useDocumentTitle(project?.title);

  if (!project) {
    return (
      <div className="empty">
        <p>해당 작업을 찾을 수 없습니다.</p>
        <Link to="/">작업 목록으로</Link>
      </div>
    );
  }

  const category = categoryOf(project);
  const { prev, next } = neighbors(project.slug);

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
          ← 작업 목록
        </Link>
        <p className="page-head__eyebrow">
          {category.label}
          {project.draft ? <span className="badge">초안 — 배포 시 숨김</span> : null}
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
        <h2 className="section__title">정보</h2>
        <dl className="spec">
          <SpecRow label="분류">{category.label}</SpecRow>
          {project.type ? <SpecRow label="유형">{project.type}</SpecRow> : null}
          <SpecRow label="연도">
            <span className="num">{project.year}</span>
          </SpecRow>
          {project.role ? <SpecRow label="역할">{project.role}</SpecRow> : null}
          {project.award ? (
            <SpecRow label="수상">
              <span className="accent">{project.award}</span>
            </SpecRow>
          ) : null}
          {project.tools.length > 0 ? (
            <SpecRow label="도구">
              <span className="chips">
                {project.tools.map((tool) => (
                  <span key={tool} className="chip">
                    {tool}
                  </span>
                ))}
              </span>
            </SpecRow>
          ) : null}
          {project.links.length > 0 ? (
            <SpecRow label="링크">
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
          <h2 className="section__title">설명</h2>
          <div className="prose" onClick={onProseClick} dangerouslySetInnerHTML={{ __html: project.html }} />
        </section>
      ) : null}

      {project.figures.length > 0 || !project.cover ? (
        <section className="section">
          <h2 className="section__title">이미지</h2>
          <div className="figs">
            {project.figures.map((figure) => (
              <Fig key={figure.name} figure={figure} alt={project.title} />
            ))}
            {!project.cover && project.figures.length === 0 ? <Fig alt={project.title} /> : null}
          </div>
        </section>
      ) : null}

      <nav className="pager" aria-label="이전·다음 작업">
        {prev ? (
          <Link to={`/projects/${prev.slug}`} className="pager__prev">
            <small>← 이전 작업</small>
            <span>{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/projects/${next.slug}`} className="pager__next">
            <small>다음 작업 →</small>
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
