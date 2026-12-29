import type { Entry } from "virtual:content";
import { useDocumentTitle, useProfile } from "../lib/content";
import { useLang } from "../lib/i18n";

export default function ProfilePage() {
  const profile = useProfile();
  const { t, lang } = useLang();
  useDocumentTitle(t("profile_title"));

  const schedules: [string, Entry[]][] = [
    [t("career"), profile.career],
    [t("experience"), profile.experience],
    [t("early_experience"), profile.earlyExperience],
    [t("education"), profile.education],
    [t("activities"), profile.activities],
    [t("certificates"), profile.certificates],
    [t("awards"), profile.awards],
  ];

  return (
    <article>
      <header className="page-head">
        <h1>
          {profile.name}
          {lang === "ko" && profile.nameEn ? <span className="h1__en">{profile.nameEn}</span> : null}
        </h1>
        {profile.role ? <p className="page-head__lead">{profile.role}</p> : null}
      </header>

      <section className="section">
        <h2 className="section__title">{t("profile_intro")}</h2>
        <div className="profile">
          {profile.photo ? (
            <figure className="profile__photo">
              <img src={profile.photo} alt={`${profile.name} ${t("photo_alt")}`} />
            </figure>
          ) : null}
          {profile.html ? <div className="prose" dangerouslySetInnerHTML={{ __html: profile.html }} /> : null}
        </div>
      </section>

      {schedules.map(([title, entries]) => (entries.length > 0 ? <Schedule key={title} title={title} entries={entries} /> : null))}

      {profile.skills.length > 0 ? (
        <section className="section">
          <h2 className="section__title">{t("skills")}</h2>
          <dl className="spec">
            {profile.skills.map((skill) => (
              <div key={skill.group}>
                <dt>{skill.group}</dt>
                <dd>
                  <span className="chips">
                    {skill.items.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
    </article>
  );
}

function Schedule({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <section className="section">
      <h2 className="section__title">{title}</h2>
      <dl className="spec">
        {entries.map((entry) => (
          <div key={`${entry.period}-${entry.title}`}>
            {/* 기간이 여러 개면(쉼표로 구분) 한 줄에 하나씩 */}
            <dt className="num">
              {entry.period?.split(/,\s*/).map((period) => (
                <div key={period}>{period}</div>
              ))}
            </dt>
            <dd>
              <strong>{entry.title}</strong>
              {entry.text ? <p className="spec__sub">{entry.text}</p> : null}
              {entry.links?.length ? (
                <p className="spec__sub">
                  {entry.links.map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="spec__link">
                      {link.label}
                    </a>
                  ))}
                </p>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
