import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { builtAt } from "virtual:content";
import AccountLink from "./AccountLink";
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
      <Link className="header__home" to="/" aria-label={`${profile.name} ${t("home")}`} title={profile.name}>
        <span className="header__portrait" />
      </Link>
      <div className="header__right">
        <nav className="header__nav" aria-label={t("nav_label")}>
          {navItems.map((item) => {
            const active = pathname === item.path || (item.path === "/work" && pathname.startsWith("/projects/"));
            return (
              <NavLink key={item.path} to={item.path} className={active ? "is-active" : undefined} aria-current={active ? "page" : undefined}>
                {t(item.key)}
              </NavLink>
            );
          })}
        </nav>
        <LangToggle />
        <AccountLink />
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
  const { t } = useLang();

  return (
    <footer className="footer">
      <span className="num">
        {t("updated")} {builtAt}
      </span>
      <button type="button" onClick={scrollToTop}>
        {t("to_top")}
      </button>
    </footer>
  );
}

function scrollToTop() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
}
