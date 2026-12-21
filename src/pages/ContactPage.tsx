import { profile, useDocumentTitle } from "../lib/content";

export default function ContactPage() {
  useDocumentTitle("연락");

  return (
    <article>
      <header className="page-head">
        <h1>연락</h1>
        {profile.contactNote ? <p className="page-head__lead">{profile.contactNote}</p> : null}
      </header>

      <section className="section">
        <h2 className="section__title">연락처</h2>
        <dl className="spec spec--contact">
          {profile.email ? (
            <div>
              <dt>이메일</dt>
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
