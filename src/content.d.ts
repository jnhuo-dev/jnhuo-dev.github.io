// plugins/content.ts가 content/ 폴더로부터 만들어내는 모듈의 타입
declare module "virtual:content" {
  export type CategoryId = "development" | "bim" | "architecture" | "side" | "notes";

  export type Category = {
    id: CategoryId;
    code: string;
    label: string;
  };

  export type Figure = {
    src: string;
    name: string;
    caption?: string;
    width?: number;
    height?: number;
  };

  export type Video = {
    /** 재생용 유튜브 주소 */
    src: string;
    label: string;
  };

  export type Pdf = {
    src: string;
    name: string;
    /** 화면에 보이는 제목. captions에서 읽는다. */
    caption?: string;
    /** 바이트 */
    size: number;
  };

  export type ProjectLink = {
    label: string;
    url: string;
  };

  export type Project = {
    slug: string;
    /** 도면번호. 예: D-01 */
    no: string;
    title: string;
    category: CategoryId;
    year: string;
    /** 노트 등에 쓰는 날짜. 예: 2026-12-21 */
    date?: string;
    tags: string[];
    type?: string;
    role?: string;
    tools: string[];
    summary?: string;
    award?: string;
    /** 홈 "대표작"에 나오는 순서. 없으면 대표작이 아니다. */
    featured?: number;
    /** 대표작에서 제목 위에 붙는 짧은 말. 예: 문제 해결 과정 */
    featuredLabel?: string;
    /** 대표작에 나오는 설명. 없으면 summary를 쓴다. */
    featuredText?: string;
    draft: boolean;
    cover?: Figure;
    figures: Figure[];
    /** links에 들어 있는 유튜브 영상 (본문에 이미 넣은 영상은 제외) */
    videos: Video[];
    /** 폴더에 들어 있는 PDF. 페이지에서 바로 볼 수 있다. */
    pdfs: Pdf[];
    html: string;
    /** 본문이 길면 글 읽기 중심 레이아웃 */
    long: boolean;
    links: ProjectLink[];
    /** index.en.md에서 읽은 영어 글. 없는 항목은 한국어를 쓴다. */
    en?: ProjectText;
  };

  export type ProjectText = {
    title?: string;
    type?: string;
    role?: string;
    summary?: string;
    award?: string;
    featuredLabel?: string;
    featuredText?: string;
    tags?: string[];
    /** 이미지·PDF 파일 이름 → 영어 캡션 */
    captions?: Record<string, string>;
    links?: ProjectLink[];
    videos?: Video[];
    html?: string;
  };

  export type Entry = {
    period?: string;
    title: string;
    text?: string;
  };

  export type Profile = {
    name: string;
    nameEn?: string;
    role?: string;
    intro?: string;
    email?: string;
    github?: string;
    contactNote?: string;
    photo?: string;
    html: string;
    career: Entry[];
    education: Entry[];
    experience: Entry[];
    /** 인턴·계약직·단기 근무 */
    earlyExperience: Entry[];
    certificates: Entry[];
    awards: Entry[];
    skills: Skill[];
    /** index.en.md에서 읽은 영어 글. 없는 항목은 한국어를 쓴다. */
    en?: ProfileText;
  };

  export type Skill = { group: string; items: string[] };

  export type ProfileText = {
    name?: string;
    role?: string;
    intro?: string;
    contactNote?: string;
    html?: string;
    career?: Entry[];
    education?: Entry[];
    experience?: Entry[];
    earlyExperience?: Entry[];
    certificates?: Entry[];
    awards?: Entry[];
    skills?: Skill[];
  };

  export const categories: Category[];
  export const projects: Project[];
  export const profile: Profile;
  export const builtAt: string;
}
