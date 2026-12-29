import { Link } from "react-router-dom";
import type { LocalProject } from "../lib/content";
import { useLang } from "../lib/i18n";

/** showCategory: 분류가 섞여 있는 홈에서, 유형·연도 대신 제목 위에 분류를 적는다 */
export default function ProjectCard({ project, showCategory = false }: { project: LocalProject; showCategory?: boolean }) {
  const { t, categoryLabel } = useLang();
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
        {showCategory ? <p className="card__category">{categoryLabel(project.category)}</p> : null}
        <h3 className="card__title">
          {project.title}
          {project.draft ? <span className="badge">{t("draft")}</span> : null}
        </h3>
        {project.summary ? <p className="card__summary">{project.summary}</p> : null}
        {showCategory ? null : (
          <p className="card__meta">
            {project.type ? <span>{project.type}</span> : null}
            <span className="num">{project.year}</span>
          </p>
        )}
        {project.award ? <p className="card__award">{project.award}</p> : null}
      </div>
    </Link>
  );
}
