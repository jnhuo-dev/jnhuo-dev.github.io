import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { builtAt } from "virtual:content";
import { useAuth } from "../lib/auth";
import { navItems, useProfile } from "../lib/content";
import { useLang, type Lang } from "../lib/i18n";
import LoginPage from "../pages/LoginPage";
import AccountLink from "./AccountLink";

export default function Layout() {
  const { pathname } = useLocation();
  const { status } = useAuth();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="site">
      <Header pathname={pathname} />
      <main className="main">
        {/* 로그인 전에는 어느 주소로 들어와도 로그인 화면만 보인다.
            화면만 가리는 것이라, 글과 이미지 파일 자체를 지키지는 못한다. */}
        {status === "in" ? <Outlet /> : status === "loading" ? null : <LoginPage />}
      </main>
      <Footer />
    </div>
  );
}

function Header({ pathname }: { pathname: string }) {
  const profile = useProfile();
  const { status } = useAuth();
  const { t } = useLang();

  return (
    <header className="header">
      <Link className="header__home" to="/" aria-label={`${profile.name} ${t("home")}`} title={profile.name}>
        <span className="header__portrait" />
      </Link>
      <div className="header__right">
        {status === "in" ? (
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
        ) : null}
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
