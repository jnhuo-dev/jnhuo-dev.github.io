import { NavLink } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { useLang } from "../lib/i18n";

/** 상단 오른쪽의 사람 아이콘. 로그인하면 Google 프로필 사진으로 바뀐다. */
export default function AccountLink() {
  const { account } = useAuth();
  const { t } = useLang();
  const label = t(account ? "account_title" : "login_title");

  return (
    <NavLink to="/login" className={({ isActive }) => `account${isActive ? " is-active" : ""}`} aria-label={label} title={label}>
      {account?.photo ? (
        <img src={account.photo} alt="" referrerPolicy="no-referrer" />
      ) : account ? (
        <span className="account__initial">{(account.name || account.email).charAt(0).toUpperCase()}</span>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6" />
        </svg>
      )}
    </NavLink>
  );
}
