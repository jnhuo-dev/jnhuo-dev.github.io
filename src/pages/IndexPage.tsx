import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ContactList from "../components/ContactList";
import ProjectCard from "../components/ProjectCard";
import { useDocumentTitle, useFeaturedProjects, useProfile } from "../lib/content";
import { useLang } from "../lib/i18n";

/** 홈: 작업·소개·연락을 짧게 보여주고, 자세한 내용은 각 탭으로 보낸다 */
export default function IndexPage() {
  useDocumentTitle();
  const profile = useProfile();
  const featured = useFeaturedProjects();
  const { t } = useLang();

  return (
    <>
      <section className="hero">
        {profile.intro ? <p className="hero__text">{profile.intro}</p> : null}
        {profile.role ? <p className="hero__role">{profile.role}</p> : null}
      </section>

      <HomeSection id="work" title={t("nav_work")} to="/work" more={t("more_work")}>
        <ul className="cards cards--home">
          {featured.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} showCategory />
            </li>
          ))}
        </ul>
      </HomeSection>

      <HomeSection id="profile" title={t("nav_profile")} to="/profile" more={t("more_profile")}>
        <dl className="spec">
          {profile.career.map((entry) => (
            <div key={`${entry.period}-${entry.title}`}>
              <dt className="num">{entry.period}</dt>
              <dd>
                <strong>{entry.title}</strong>
                {entry.text ? <p className="spec__sub">{entry.text}</p> : null}
              </dd>
            </div>
          ))}
        </dl>
      </HomeSection>

      <HomeSection id="contact" title={t("nav_contact")}>
        <ContactList />
      </HomeSection>
    </>
  );
}

type HomeSectionProps = { id: string; title: string; to?: string; more?: string; children: ReactNode };

function HomeSection({ id, title, to, more, children }: HomeSectionProps) {
  return (
    <section className="section section--home" aria-labelledby={`home-${id}`}>
      <div className="section__head">
        <h2 className="section__title" id={`home-${id}`}>
          {title}
        </h2>
        {to ? (
          <Link to={to} className="section__more">
            {more}
          </Link>
        ) : null}
      </div>
      {children}
    </section>
  );
}
