import { useAuth } from "../lib/auth";
import { useDocumentTitle } from "../lib/content";
import { useLang } from "../lib/i18n";

export default function LoginPage() {
  const { status, account, error, login, logout } = useAuth();
  const { t } = useLang();
  const title = t(account ? "account_title" : "login_title");
  useDocumentTitle(title);

  return (
    <article>
      <header className="page-head">
        <h1>{title}</h1>
        {account ? null : <p className="page-head__lead">{t("login_lead")}</p>}
      </header>

      <section className="section">
        <h2 className="section__title">{t(account ? "account_section" : "login_section")}</h2>
        <div>
          {status === "off" ? <p className="note">{t("login_off")}</p> : null}
          {status === "failed" ? <p className="note">{t("login_failed")}</p> : null}
          {error ? (
            <p className="note" role="alert">
              {t(error)}
            </p>
          ) : null}

          {account ? (
            <>
              <dl className="spec">
                <div>
                  <dt>{t("account_name")}</dt>
                  <dd>{account.name || "-"}</dd>
                </div>
                <div>
                  <dt>{t("email")}</dt>
                  <dd>{account.email || "-"}</dd>
                </div>
              </dl>
              <button type="button" className="button" onClick={logout}>
                {t("logout")}
              </button>
            </>
          ) : (
            <button type="button" className="button" onClick={login} disabled={status !== "out"}>
              {t("login_google")}
            </button>
          )}
        </div>
      </section>
    </article>
  );
}
