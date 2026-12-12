# 주식회사 ABB — PR·미디어 컨설팅 홈페이지 시안

`work/abb-pr/` 는 주식회사 ABB(에이비비)의 PR·미디어 컨설팅 공식 홈페이지 시안입니다.
정적 HTML/CSS/JS 한 벌로, 별도 빌드 없이 그대로 열거나 GitHub Pages에 올려 쓸 수 있습니다.

## 파일 구성

```
index.html            메인 페이지 (히어로·역량 스트립·About·핵심 역량 이미지 카드·미디어 네트워크·수치·프로젝트·프로세스·리더십·상담)
privacy.html          개인정보 처리방침 (상담 폼 동의 링크)
blog/index.html       블로그 목록 (인사이트 히어로 + 글 카드)
blog/press-release-ai-search-geo.html  첫 글 — 보도자료를 내도 네이버·AI 검색에 안 뜨는 이유 5가지 (Article·FAQPage·BreadcrumbList JSON-LD)
sitemap.xml           홈·블로그·글·개인정보처리방침
llms.txt              AI 검색·답변 서비스용 사이트 요약(회사 정보·페이지·서비스·표기 원칙)
robots.txt            전체 허용 + sitemap 안내
assets/css/style.css  전체 스타일 (디자인 토큰 · 반응형 · 모션)
assets/js/main.js     헤더 스크롤 상태 · 모바일 메뉴 · 등장 애니메이션 · 수치 카운터 · 프로젝트 필터 · 폼 검증
assets/img/favicon.svg  로고 마크(시그널 모티프)
assets/img/hero-agency.jpg       히어로 풀블리드 (1672×941, 129KB)
assets/img/service-media.jpg     미디어 릴레이션스 카드 (1200×900, 75KB)
assets/img/service-digital.jpg   디지털 PR·GEO 카드 (1200×900, 100KB)
assets/img/service-global.jpg    글로벌 MICE 카드 (1200×900, 138KB)
assets/img/craft-editorial.jpg   About 에디토리얼 밴드 (1200×800, 128KB)
assets/img/blog-ai-search-pr.jpg   블로그 대표 이미지 (1600×900, 117KB) · -m.jpg 모바일 960w
_shots/               검증용 캡처 스크립트 (capture.py · fullpage.py · audit.py, git 제외)
```

## 로컬 미리보기

```bash
cd work/abb-pr
python3 -m http.server 8000
# http://localhost:8000
```

## 배포 전에 채워야 할 것

| 항목 | 현재 상태 | 할 일 |
|---|---|---|
| 상담 폼 전송 | `index.html` 의 `<form action="https://formspree.io/f/YOUR_FORM_ID">` | Formspree에서 폼을 만들고 `YOUR_FORM_ID` 를 실제 ID로 교체. 미교체 상태에서는 전송 대신 안내 문구가 뜨도록 처리해 두었습니다. |
| 도메인·canonical | canonical 미지정, OG url 없음 | 도메인 확정 후 `<link rel="canonical">`, `og:url`, `og:image` 추가 |
| 미디어 파트너 링크 | 푸터 매체명이 실제 도메인으로 연결됨 | 2026-12-12 완료 — 블록체인투데이·AI투데이·CEO투데이·전자신문·아시아투데이·파이낸스투데이 |
| 검색 등록 | robots.txt / sitemap.xml 없음 | 도메인 확정 후 생성, 네이버·구글 서치콘솔 등록 |
| 대표 이미지 | `assets/img/hero-agency.jpg` (1672×941) OG/Twitter 카드 지정 | 도메인 확정 후 `og:image` 절대 URL 교체 |

### GitHub Pages 배포 예시

```bash
cd work/abb-pr
git init && git add . && git commit -m "ABB PR agency site"
git branch -M main
git remote add origin https://github.com/<계정>/<저장소>.git
git push -u origin main
# GitHub → Settings → Pages → Source: Deploy from a branch → main / (root)
touch .nojekyll   # 필요 시
```

## 콘텐츠 원칙 (허위 실적 없음)

모든 문구는 실제 운영·수행 중인 자산과 프로젝트만으로 구성했습니다.

- **수치**: 미디어 파트너 6곳, 기자·언론사 네트워크 191명(2026-11-27 보도자료 228명 배포·실도달 190명, 반송 정리 후 191명 명단 기준), B2B 네트워크 28,800+, 산업군 프로젝트 6개
- **미디어 포지션**: 매체를 소유·직접 운영한다는 표현은 쓰지 않는다. 여섯 곳의 미디어 파트너(블록체인투데이 · AI투데이 · CEO투데이 · 전자신문 · 아시아투데이 · 파이낸스투데이)와의 협업 네트워크로 설명한다. 2026-12-12 사용자 지시.
- **프로젝트 7건**: AI투데이 / 엑스포메이트(CES 2027) / 메디지오닷컴 / 모두의 제조 AX / 글로벌번역·아포스티유코리아·LOCAL INTERP / 에코리본 에코파워 / 탐정법인 홍익
- **문의처**: 주식회사 ABB 홍보팀 · ecoceo32@gmail.com (전화번호는 사이트에 노출하지 않음)
- **사업자 정보**: (주)에이비비 · 대표 정주필 · 817-86-02211 · 서울특별시 서초구 강남대로 365, 17층
- 가짜 고객사 로고, 수상 이력, 후기, 파트너 로고는 넣지 않았습니다. 아이콘은 전부 인라인 SVG이며 이모지는 쓰지 않았습니다.
- 이미지는 모두 AI 생성 스톡(에디토리얼 톤)으로, 실제 인물·고객사·로고가 아닙니다.

## 검증 결과

- 2026-12-12 디자인 전면 개편 후 재검증: 1440 / 1024 / 768 / 390 에서 가로 스크롤·요소 넘침 0건, 콘솔 에러 0건
- 이미지 5장 모두 `naturalWidth > 0` 로드, lazy 이미지는 스크롤 후 로드 확인
- 모바일 메뉴: 스크롤 후 열어도 패널이 잘리지 않도록 헤더 `backdrop-filter` 예외 처리
- 프로젝트 필터(Finance 1건), 수치 카운터(5곳·191명·28,800+·6개), 폼 검증·미연동 안내, 앵커 오프셋(92px) 동작 확인
- 캡처: `browser/abb_pr_*.png` (라이브 1440/390 히어로·섹션·전체 페이지)

재검증:

```bash
python3 work/abb-pr/_shots/capture.py    # 섹션별 캡처 + 레이아웃 감사
python3 work/abb-pr/_shots/fullpage.py   # 전체 페이지 이어붙인 미리보기
python3 work/abb-pr/_shots/audit.py      # 브레이크포인트별 넘침 검사
```

## 블로그 운영 메모 (2026-12-13 시작)

- 목록: `/blog/` · 개별 글: `/blog/{slug}.html` (정적 HTML). 상단 메뉴·푸터의 `블로그` 링크로 연결.
- 글 한 편의 기본 구성: 질문형 H2 5~6개 → 핵심 요약(TL;DR) → 비교표 1개 → FAQ(details) → 참고 자료 → 상담 CTA.
- 필수 JSON-LD: `Article` + `FAQPage` + `BreadcrumbList` (목록 페이지는 `Blog`).
- 규칙: 이모지 금지, 전화번호·카카오톡 링크 금지(이메일·상담 폼만), "미디어 소유·직접 운영" 표현 금지, 없는 수치·고객사례 창작 금지.
- 새 글을 올릴 때: 파일 추가 → `blog/index.html` 카드 추가 → `sitemap.xml` URL 추가 → `llms.txt`의 "블로그 글" 목록 갱신.
- 연재 계획: 주 2회(사용자 지시, 2026-12-12). 정기 발행은 예약 작업으로 등록해 운영한다.
