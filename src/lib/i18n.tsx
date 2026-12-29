import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CategoryId, Figure, Profile, Project } from "virtual:content";

export type Lang = "ko" | "en";

const STORAGE_KEY = "lang";

/** 화면에 고정으로 나오는 문구. 작업·소개 글은 content/의 index.en.md에서 온다. */
const STRINGS = {
  ko: {
    nav_home: "홈",
    nav_work: "작업",
    work_title: "작업",
    more_work: "전체 작업 보기 →",
    more_profile: "소개 더 보기 →",
    nav_profile: "소개",
    nav_contact: "연락",
    nav_label: "주요 메뉴",
    home: "홈",
    lang_label: "언어 선택",
    back: "← 작업 목록",
    not_found: "해당 작업을 찾을 수 없습니다.",
    to_list: "작업 목록으로",
    draft: "초안",
    draft_hidden: "초안 — 배포 시 숨김",
    image_pending: "이미지 준비 중",
    view_original: "원본 크기로 보기",
    section_info: "정보",
    section_desc: "설명",
    section_images: "이미지",
    spec_category: "분류",
    spec_type: "유형",
    spec_year: "연도",
    spec_role: "역할",
    spec_award: "수상",
    spec_tools: "도구",
    spec_links: "링크",
    spec_date: "날짜",
    spec_tags: "태그",
    section_pdf: "PDF",
    pdf_open: "PDF 열기",
    prev: "← 이전 작업",
    next: "다음 작업 →",
    pager_label: "이전·다음 작업",
    profile_title: "소개",
    profile_intro: "소개",
    career: "경력 흐름",
    experience: "경력",
    early_experience: "인턴·계약직·단기 근무",
    education: "학력",
    activities: "동아리 활동",
    certificates: "자격",
    awards: "수상",
    skills: "기술",
    photo_alt: "사진",
    contact_title: "연락",
    contact_section: "연락처",
    email: "이메일",
    updated: "마지막 업데이트",
    to_top: "맨 위로 ↑",
    machine_note: "",
    login_title: "로그인",
    login_lead: "로그인 기능을 시험하는 페이지입니다. 로그인하지 않아도 모든 작업을 볼 수 있습니다.",
    login_section: "계정으로 로그인",
    login_google: "Google로 로그인",
    login_off: "아직 Firebase 설정값을 넣지 않아 로그인할 수 없습니다.",
    login_failed: "로그인 기능을 불러오지 못했습니다. 인터넷 연결을 확인하고 새로고침해 주세요.",
    login_error: "로그인하지 못했습니다. 잠시 뒤 다시 시도해 주세요.",
    login_error_popup: "브라우저가 로그인 창을 막았습니다. 팝업을 허용하고 다시 눌러 주세요.",
    login_error_domain: "이 주소는 Firebase의 승인된 도메인에 없습니다.",
    login_error_provider: "Firebase에서 Google 로그인이 아직 켜져 있지 않습니다.",
    logout: "로그아웃",
    account_title: "내 계정",
    account_section: "로그인 정보",
    account_name: "이름",
  },
  en: {
    nav_home: "Home",
    nav_work: "Work",
    work_title: "Work",
    more_work: "All work →",
    more_profile: "More about me →",
    nav_profile: "About",
    nav_contact: "Contact",
    nav_label: "Main menu",
    home: "home",
    lang_label: "Language",
    back: "← All work",
    not_found: "Project not found.",
    to_list: "Back to all work",
    draft: "Draft",
    draft_hidden: "Draft — hidden when deployed",
    image_pending: "Image coming soon",
    view_original: "View full size",
    section_info: "Info",
    section_desc: "Overview",
    section_images: "Images",
    spec_category: "Category",
    spec_type: "Type",
    spec_year: "Year",
    spec_role: "Role",
    spec_award: "Award",
    spec_tools: "Tools",
    spec_links: "Links",
    spec_date: "Date",
    spec_tags: "Tags",
    section_pdf: "PDF",
    pdf_open: "Open PDF",
    prev: "← Previous",
    next: "Next →",
    pager_label: "Previous and next project",
    profile_title: "About",
    profile_intro: "Intro",
    career: "Career path",
    experience: "Experience",
    early_experience: "Internship, contract & short-term work",
    education: "Education",
    activities: "Student club",
    certificates: "Certifications",
    awards: "Awards",
    skills: "Skills",
    photo_alt: "photo",
    contact_title: "Contact",
    contact_section: "Reach me",
    email: "Email",
    updated: "Last updated",
    to_top: "Back to top ↑",
    machine_note: "This page has no English version yet, so it is shown in Korean.",
    login_title: "Sign in",
    login_lead: "This page is a sign-in test. You can see all the work without signing in.",
    login_section: "Use an account",
    login_google: "Sign in with Google",
    login_off: "Sign-in is unavailable because Firebase is not set up yet.",
    login_failed: "Could not load sign-in. Check your connection and refresh the page.",
    login_error: "Could not sign in. Please try again shortly.",
    login_error_popup: "Your browser blocked the sign-in window. Allow pop-ups and try again.",
    login_error_domain: "This address is not in Firebase's authorized domains.",
    login_error_provider: "Google sign-in is not turned on in Firebase yet.",
    logout: "Sign out",
    account_title: "My account",
    account_section: "Signed in as",
    account_name: "Name",
  },
} as const;

export type StringKey = keyof (typeof STRINGS)["ko"];

const CATEGORY_LABELS: Record<Lang, Record<CategoryId, string>> = {
  ko: { development: "개발", bim: "BIM", architecture: "건축 설계", side: "사이드 프로젝트", notes: "공부 노트" },
  en: { development: "Development", bim: "BIM", architecture: "Architecture", side: "Side Projects", notes: "Study Notes" },
};

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: StringKey) => string;
  categoryLabel: (id: CategoryId) => string;
};

const LangContext = createContext<LangContextValue | null>(null);

function initialLang(): Lang {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "ko" || saved === "en") return saved;
  // 처음 온 사람은 브라우저 언어를 따른다. 한국어가 아니면 영어.
  return navigator.language.toLowerCase().startsWith("ko") ? "ko" : "en";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    localStorage.setItem(STORAGE_KEY, next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      setLang,
      t: (key) => STRINGS[lang][key],
      categoryLabel: (id) => CATEGORY_LABELS[lang][id],
    }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const value = useContext(LangContext);
  if (!value) throw new Error("useLang must be used inside LangProvider");
  return value;
}

const stem = (name: string) => name.replace(/\.[^.]+$/, "").toLowerCase();

function localizeCaption<T extends { name: string; caption?: string }>(figure: T | undefined, captions?: Record<string, string>): T | undefined {
  if (!figure || !captions) return figure;
  const match = Object.entries(captions).find(([key]) => key === figure.name || stem(key) === stem(figure.name));
  return match ? { ...figure, caption: match[1] } : figure;
}

/** 영어로 볼 때, index.en.md에 있는 항목만 바꿔 끼운다. */
export function localizeProject(project: Project, lang: Lang): Project & { translated: boolean } {
  const en = project.en;
  if (lang === "ko" || !en) return { ...project, translated: lang === "ko" };
  return {
    ...project,
    title: en.title ?? project.title,
    type: en.type ?? project.type,
    role: en.role ?? project.role,
    summary: en.summary ?? project.summary,
    award: en.award ?? project.award,
    tags: en.tags ?? project.tags,
    links: en.links ?? project.links,
    videos: en.videos ?? project.videos,
    html: en.html ?? project.html,
    cover: localizeCaption(project.cover, en.captions),
    figures: project.figures.map((figure) => localizeCaption(figure, en.captions)!),
    pdfs: project.pdfs.map((pdf) => localizeCaption(pdf, en.captions)!),
    translated: Boolean(en.html) || !project.html,
  };
}

export function localizeProfile(profile: Profile, lang: Lang): Profile {
  const en = profile.en;
  if (lang === "ko" || !en) return profile;
  return {
    ...profile,
    name: en.name ?? profile.nameEn ?? profile.name,
    role: en.role ?? profile.role,
    intro: en.intro ?? profile.intro,
    workNote: en.workNote ?? profile.workNote,
    contactNote: en.contactNote ?? profile.contactNote,
    html: en.html ?? profile.html,
    career: en.career ?? profile.career,
    education: en.education ?? profile.education,
    activities: en.activities ?? profile.activities,
    experience: en.experience ?? profile.experience,
    earlyExperience: en.earlyExperience ?? profile.earlyExperience,
    certificates: en.certificates ?? profile.certificates,
    awards: en.awards ?? profile.awards,
    skills: en.skills ?? profile.skills,
  };
}
