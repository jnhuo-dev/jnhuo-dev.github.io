# 사이트 내용 관리

사이트에 보이는 글과 이미지는 전부 이 `content/` 폴더에 있습니다. 코드는 건드리지 않아도 됩니다. 브라우저 탭 제목과 카톡·링크드인 링크 미리보기 문구도 `profile/index.md`의 `name`, `role`, `description`에서 자동으로 만들어지니, `index.html`은 고치지 않아도 됩니다.

```
content/
  profile/
    index.md        소개 페이지, 이름·이메일 같은 공통 정보
    photo.jpeg      프로필 사진
  projects/
    _template/      새 작업용 템플릿 (사이트에 안 보임)
    kinetic-void/
      index.md      작업 정보 + 본문
      cover.jpg     대표 이미지
      image-01.jpg  나머지 이미지 (파일 이름 순서대로 표시)
```

## 새 작업 추가하기

### 방법 1. GitHub 웹사이트에서 (PC 설정 없이, 휴대폰도 가능)

1. 저장소의 `content/projects` 폴더로 들어갑니다.
2. **Add file → Create new file**을 누르고, 이름 칸에 `새-폴더-이름/index.md`를 입력합니다. `/`를 치면 폴더가 만들어집니다.
3. `_template/index.md`의 내용을 복사해 붙여넣고 채운 뒤 **Commit changes**를 누릅니다.
4. 방금 만든 폴더로 들어가 **Add file → Upload files**로 이미지를 올립니다. 대표 이미지는 `cover.jpg`로 올립니다.
5. 1~2분 뒤 저장소의 **Actions** 탭에 초록 체크가 뜨면 사이트에 반영된 것입니다. 빨간 X가 뜨면 눌러서 오류 메시지를 확인하세요. 어느 파일의 무엇이 문제인지 한국어로 나옵니다.

### 방법 2. 내 PC에서

```bash
npm run new -- 새-폴더-이름
```

폴더와 `index.md`가 만들어집니다. 이미지를 넣고 `npm run dev`로 확인한 뒤 커밋하고 push하면 자동으로 배포됩니다.

## 규칙

- **폴더 이름**은 주소(URL)로 쓰입니다. 영어 소문자, 숫자, `-`만 씁니다. 예: `rebar-auto-placer`
- **필수 항목**은 `title`, `category`, `year` 세 개뿐입니다. 나머지는 없어도 됩니다.
- **category**: `development`(개발), `bim`, `architecture`(건축 설계), `side`(사이드 프로젝트), `notes`(공부 노트)
- **사이드 프로젝트**(`side`)는 작은 카드 3열로 나옵니다. 간단한 토이 프로젝트용이고, 이미지가 없어도 됩니다.
- **공부 노트**(`notes`)는 이미지 없이 "날짜 · 제목 · 태그" 목록으로 나옵니다. `year` 대신 `date: 2026-12-21`만 써도 되고, 최신 날짜가 위로 옵니다. 주제는 `tags: [Revit API, WPF]`로 붙입니다.
- **PDF**는 폴더에 넣기만 하면 작업 페이지에서 바로 볼 수 있습니다. 필기 노트처럼 PDF만 있으면 본문은 비워도 됩니다. 여러 개면 파일 이름 순서로 나오고, 제목은 `captions`에 `파일이름.pdf: 제목`으로 씁니다. 저장소가 공개라서, 올리기 전에 계정·이메일 같은 개인정보가 없는지 확인하세요.
- **순서**: 분류별로 최신 연도가 위에 옵니다. 같은 연도끼리는 `order`가 작은 것이 위입니다.
- **대표작**: 홈 맨 위에 나옵니다. `featured: 1`처럼 순서를 숫자로 쓰면 들어가고, 줄을 지우면 빠집니다. 3개 정도가 적당합니다. 제목 위의 짧은 말은 `featuredLabel`, 설명은 `featuredText`에 씁니다(없으면 `summary`가 나옵니다). 영어는 `index.en.md`에 같은 이름으로 씁니다. 대표작도 아래 분류별 목록에 그대로 나옵니다.
- **이미지**는 jpg, png, webp를 쓸 수 있습니다. 휴대폰 사진처럼 큰 파일은 가로 1600~2000px 정도로 줄여서 올리면 사이트가 빨라집니다.
- **대표 이미지**: `cover.jpg` → 없으면 파일 이름순 첫 번째 이미지. `cover: 03.jpg`처럼 직접 고를 수도 있습니다.
- **수상한 작업**은 `award: 2019 BIM AWARDS 우수상`처럼 적으면 작업 페이지와 목록 미리보기에 표시됩니다.
- **작성 중인 작업**은 `draft: true`를 넣으면 배포된 사이트에서 숨겨지고, 내 PC(`npm run dev`)에서만 '초안' 표시와 함께 보입니다.
- 값 안에 `:`이나 `#`이 들어가면 `"따옴표"`로 감싸주세요. 예: `summary: "결과: 보고서 자동 생성"`
- 다른 작업으로 가는 링크: `[JHSLab Add-in](#/projects/jhslab-addin)`
- **유튜브 영상**: `links`에 유튜브 주소를 넣으면 대표 이미지 아래에서 바로 재생됩니다. 본문 중간에 넣고 싶으면 주소만 한 줄에 따로 쓰세요. (같은 영상을 두 번 넣어도 한 번만 나옵니다)
- **긴 글**은 자동으로 글 읽기 좋은 배치로 바뀝니다. 본문이 넓어지고, 작업 정보 표가 오른쪽에 따라다닙니다.
- 템플릿 문구(`작업 이름`, `목록과 미리보기에 나오는 한 줄 설명`)를 그대로 두면 배포가 멈춥니다. 작성 중이면 `draft: true`를 넣으세요.

## 영어 버전 (EN 버튼)

사이트 오른쪽 위의 `KO | EN` 버튼으로 언어를 바꿀 수 있습니다. 처음 방문한 사람은 브라우저 언어를 따르고(한국어가 아니면 영어), 고른 언어는 기억됩니다.

영어 글은 같은 폴더의 `index.en.md`에 씁니다. 바꾸고 싶은 항목만 쓰면 되고, 빠진 항목은 한국어 값이 그대로 나옵니다.

```md
---
title: BIM Review Report Automation   # 없으면 한국어 title
summary: 영어 한 줄 설명
type: Revit add-in
role: Personal project
award: 2019 BIM AWARDS Excellence Prize
captions:
  cover.jpg: 영어 캡션
links:
  Video: https://youtu.be/...          # 링크 이름만 영어로 (주소는 같게)
---

영어 본문
```

- 쓸 수 있는 항목: `title`, `summary`, `type`, `role`, `award`, `captions`, `links`, `featuredLabel`, `featuredText` 와 본문. 연도·분류·도구·이미지는 한국어 파일 것을 같이 씁니다.
- `index.en.md`가 없거나 본문이 비어 있으면, EN에서는 한국어 본문 위에 "아직 영어 버전이 없다"는 안내가 나옵니다.
- 소개 페이지는 `profile/index.en.md`에 `name`, `role`, `intro`, `contactNote`, `career`, `education`, `experience`, `earlyExperience`(인턴·계약직·단기 근무), `certificates`, `awards`, `skills`, 본문을 쓸 수 있습니다.

## 본문 쓰는 법

`---` 아래는 자유롭게 씁니다.

```md
그냥 쓰면 문단이 됩니다. 빈 줄로 문단을 나눕니다.

## 소제목

- 목록
- **굵게**

![1층 평면도](01.jpg)   ← 본문 중간에 이미지 넣기

https://youtu.be/영상ID   ← 본문 중간에 영상 넣기 (주소만 한 줄에)
```
