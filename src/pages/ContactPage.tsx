import { useDocumentTitle, useProfile } from "../lib/content";
import { useLang } from "../lib/i18n";

export default function ContactPage() {
  const profile = useProfile();
  const { t } = useLang();
  useDocumentTitle(t("contact_title"));

  return (
    <article>
      <header className="page-head">
        <h1>{t("contact_title")}</h1>
        {profile.contactNote ? <p className="page-head__lead">{profile.contactNote}</p> : null}
      </header>

      <section className="section">
        <h2 className="section__title">{t("contact_section")}</h2>
        <dl className="spec spec--contact">
          {profile.email ? (
            <div>
              <dt>{t("email")}</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
          ) : null}
          {profile.github ? (
            <div>
              <dt>GitHub</dt>
              <dd>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  {profile.github.replace(/^https?:\/\//, "")}
                </a>
              </dd>
            </div>
          ) : null}
        </dl>
      </section>
    </article>
  );
}
