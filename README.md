# 주식회사 ABB — PR·미디어 컨설팅 홈페이지 시안

`work/abb-pr/` 는 주식회사 ABB(에이비비)의 PR·미디어 컨설팅 공식 홈페이지 시안입니다.
정적 HTML/CSS/JS 한 벌로, 별도 빌드 없이 그대로 열거나 GitHub Pages에 올려 쓸 수 있습니다.

## 파일 구성

```
index.html            메인 페이지 (히어로·수치·About·미디어 네트워크·서비스·프로젝트·프로세스·리더십·상담)
privacy.html          개인정보 처리방침 (상담 폼 동의 링크)
assets/css/style.css  전체 스타일 (디자인 토큰 · 반응형 · 모션)
assets/js/main.js     헤더 스크롤 상태 · 모바일 메뉴 · 등장 애니메이션 · 수치 카운터 · 프로젝트 필터 · 폼 검증
assets/img/favicon.svg  로고 마크(시그널 모티프)
_shots/               검증용 캡처 스크립트 (capture.py · fullpage.py · audit.py)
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
| 자체 미디어 외부 링크 | 푸터의 매체명이 모두 `#media` 로 연결 | 블록체인투데이·AI투데이·CEO투데이·STO LINK NET·퀀텀투데이 실제 도메인 확인 후 연결 |
| 검색 등록 | robots.txt / sitemap.xml 없음 | 도메인 확정 후 생성, 네이버·구글 서치콘솔 등록 |
| 대표 이미지 | OG 이미지 없음 | 1200×630 이미지 제작 후 `og:image` 지정 |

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

- **수치**: 자체 미디어 5곳, 기자·언론사 네트워크 190+(2026-11-27 보도자료 228명 배포·실도달 190명, 반송 정리 후 191명 명단 기준), B2B 네트워크 28,800+, 산업군 프로젝트 6+
- **자체 미디어**: 블록체인투데이 · AI투데이 · CEO투데이 · STO LINK NET · 퀀텀투데이
- **프로젝트 8건**: AI투데이·퀀텀투데이 / 엑스포메이트(CES 2027) / 메디지오닷컴 / 모두의 제조 AX / STO LINK NET / 글로벌번역·아포스티유코리아·LOCAL INTERP / 에코리본 에코파워 / 탐정법인 홍익
- **문의처**: 주식회사 ABB 홍보팀 · ecoceo32@gmail.com (전화번호는 사이트에 노출하지 않음)
- **사업자 정보**: (주)에이비비 · 대표 정주필 · 817-86-02211 · 서울특별시 서초구 강남대로 365, 17층
- 가짜 고객사 로고, 수상 이력, 후기, 파트너 로고는 넣지 않았습니다. 아이콘은 전부 인라인 SVG이며 이모지는 쓰지 않았습니다.

## 검증 결과

- 뷰포트 1920 / 1440 / 1280 / 1024 / 768 / 390 / 360 에서 가로 스크롤·요소 넘침·텍스트 잘림 0건
- 콘솔 에러 0건, 내부 앵커 링크 전부 유효, 중복 id 없음, 태그 누락 없음
- 앵커 이동 시 고정 헤더 가림 없음(`scroll-padding-top` 96px 확인)
- 모바일 메뉴 열기/닫기, 프로젝트 필터(Finance 선택 시 1건 노출), 폼 필수값 검증·동의 미체크 안내 동작 확인
- 캡처: `browser/abb_pr_*.png` (히어로·수치·About·미디어·서비스·프로젝트·프로세스·리더십·상담·푸터, 1440/390, 전체 페이지, 폼 상태, 개인정보 페이지)

재검증:

```bash
python3 work/abb-pr/_shots/capture.py    # 섹션별 캡처 + 레이아웃 감사
python3 work/abb-pr/_shots/fullpage.py   # 전체 페이지 이어붙인 미리보기
python3 work/abb-pr/_shots/audit.py      # 브레이크포인트별 넘침 검사
```
