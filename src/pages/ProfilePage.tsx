import type { Entry } from "virtual:content";
import { profile, useDocumentTitle } from "../lib/content";

export default function ProfilePage() {
  useDocumentTitle("소개");

  const schedules: [string, Entry[]][] = [
    ["경력 흐름", profile.career],
    ["경력", profile.experience],
    ["학력", profile.education],
    ["자격", profile.certificates],
    ["수상", profile.awards],
  ];

  return (
    <article>
      <header className="page-head">
        <h1>
          {profile.name}
          {profile.nameEn ? <span className="h1__en">{profile.nameEn}</span> : null}
        </h1>
        {profile.role ? <p className="page-head__lead">{profile.role}</p> : null}
      </header>

      <section className="section">
        <h2 className="section__title">소개</h2>
        <div className="profile">
          {profile.photo ? (
            <figure className="profile__photo">
              <img src={profile.photo} alt={`${profile.name} 사진`} />
            </figure>
          ) : null}
          {profile.html ? <div className="prose" dangerouslySetInnerHTML={{ __html: profile.html }} /> : null}
        </div>
      </section>

      {schedules.map(([title, entries]) => (entries.length > 0 ? <Schedule key={title} title={title} entries={entries} /> : null))}

      {profile.skills.length > 0 ? (
        <section className="section">
          <h2 className="section__title">기술</h2>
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
            <dt className="num">{entry.period ?? ""}</dt>
            <dd>
              <strong>{entry.title}</strong>
              {entry.text ? <p className="spec__sub">{entry.text}</p> : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
