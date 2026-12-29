import { useProfile } from "../lib/content";
import { useLang } from "../lib/i18n";

/** 사진과 소개 글. 홈과 소개 페이지에서 같이 쓴다 */
export default function ProfileIntro() {
  const profile = useProfile();
  const { t } = useLang();

  return (
    <div className="profile">
      {profile.photo ? (
        <figure className="profile__photo">
          <img src={profile.photo} alt={`${profile.name} ${t("photo_alt")}`} />
        </figure>
      ) : null}
      {profile.html ? <div className="prose" dangerouslySetInnerHTML={{ __html: profile.html }} /> : null}
    </div>
  );
}
