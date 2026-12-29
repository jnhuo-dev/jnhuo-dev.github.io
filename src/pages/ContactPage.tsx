import ContactList from "../components/ContactList";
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
        <ContactList />
      </section>
    </article>
  );
}
