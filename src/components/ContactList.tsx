import { useProfile } from "../lib/content";
import { useLang } from "../lib/i18n";

/** 이메일·GitHub 표. 홈과 연락 페이지에서 같이 쓴다 */
export default function ContactList() {
  const profile = useProfile();
  const { t } = useLang();

  return (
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
  );
}
