import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { navItems, useProfile } from "../lib/content";
import { useLang, type Lang } from "../lib/i18n";

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="site">
      <Header pathname={pathname} />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function Header({ pathname }: { pathname: string }) {
  const profile = useProfile();
  const { t } = useLang();

  return (
    <header className="header">
      <Link className="header__name" to="/">
        {profile.name}
      </Link>
      <div className="header__right">
        <nav className="header__nav" aria-label={t("nav_label")}>
          {navItems.map((item) => {
            const active = item.path === "/" ? pathname === "/" || pathname.startsWith("/projects/") : pathname === item.path;
            return (
              <NavLink key={item.path} to={item.path} className={active ? "is-active" : undefined} aria-current={active ? "page" : undefined}>
                {t(item.key)}
              </NavLink>
            );
          })}
        </nav>
        <LangToggle />
      </div>
    </header>
  );
}

const LANGS: { id: Lang; label: string }[] = [
  { id: "ko", label: "KO" },
  { id: "en", label: "EN" },
];

function LangToggle() {
  const { lang, setLang, t } = useLang();

  return (
    <div className="lang" role="group" aria-label={t("lang_label")}>
      {LANGS.map((item) => (
        <button
          key={item.id}
          type="button"
          className={item.id === lang ? "is-active" : undefined}
          aria-pressed={item.id === lang}
          onClick={() => setLang(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function Footer() {
  const profile = useProfile();
  const { lang } = useLang();
  const githubHandle = profile.github?.replace(/^https?:\/\/(www\.)?github\.com\//, "").replace(/\/$/, "");
  const subName = lang === "ko" ? profile.nameEn : undefined;

  return (
    <footer className="footer">
      <div className="footer__name">
        <strong>{profile.name}</strong>
        {subName ? <span>{subName}</span> : null}
      </div>
      <ul className="footer__links">
        {profile.email ? (
          <li>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
        ) : null}
        {profile.github ? (
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub · {githubHandle}
            </a>
          </li>
        ) : null}
      </ul>
    </footer>
  );
}
