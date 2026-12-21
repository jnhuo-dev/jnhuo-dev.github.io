import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { navItems, profile } from "../lib/content";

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
  return (
    <header className="header">
      <Link className="header__name" to="/">
        {profile.name}
      </Link>
      <nav className="header__nav" aria-label="주요 메뉴">
        {navItems.map((item) => {
          const active = item.path === "/" ? pathname === "/" || pathname.startsWith("/projects/") : pathname === item.path;
          return (
            <NavLink key={item.path} to={item.path} className={active ? "is-active" : undefined} aria-current={active ? "page" : undefined}>
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </header>
  );
}

function Footer() {
  const githubHandle = profile.github?.replace(/^https?:\/\/(www\.)?github\.com\//, "").replace(/\/$/, "");

  return (
    <footer className="footer">
      <div className="footer__name">
        <strong>{profile.name}</strong>
        {profile.nameEn ? <span>{profile.nameEn}</span> : null}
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
