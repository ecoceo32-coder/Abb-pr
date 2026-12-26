/* ==========================================================================
   ABB PR 공식 가격표 — 단일 설정 객체 (2026-12-26 최종 확정 · #183189)
   --------------------------------------------------------------------------
   · 단건 패키지 v3 + 연간 구독 패키지 3종 + 선택 옵션 2종
   · 금액 · USD 참고가 · SNS 배포 문구 · 선납 할인율은 이 파일(window.PRICING)
     한 곳에서만 바꿉니다. pricing.js 가 이 객체로 카드·옵션·신청폼·예상 금액을
     전부 다시 그립니다.
   · 견적서 원본: downloads/보관/ABB_PR_공식_가격표_20261226.md
   ========================================================================== */
window.PRICING = {
  version: 'final-20261226',
  confirmedAt: '2026-12-26',

  /* 가격표 첫 화면에 열어 둘 탭 — 'single' (단건) 또는 'annual' (연간) */
  defaultTab: 'single',

  /* 환산 기준 — USD 참고가 (1 USD ≈ 1,355원). 패키지 USD는 확정 카드의 값 그대로. */
  usdRate: 1355,

  /* 연간 일시불 선납 추가 할인율 (10%) */
  prepayRate: 0.10,

  /* ---------------------------------------------------------------------
     단건 패키지 (v3 · 전 패키지 SNS 포함)
     --------------------------------------------------------------------- */
  single: [
    {
      id: 'basic',
      no: '01',
      cat: { ko: '국내', en: 'Korea' },
      name: { ko: '국내 PR 베이직', en: 'Korea PR Basic' },
      badge: null,
      featured: false,
      price: 600000,
      usd: 440,
      desc: { ko: '네이버 2곳·구글 3곳으로 빠르게 알리는 기본 패키지', en: 'Essential package with 2 Naver + 3 Google placements' },
      features: [
        { ko: '네이버 제휴 매체 2곳 이상 + 구글 뉴스 3곳 이상 게재 **보장**', en: '2+ Naver + 3+ Google News media placements **guaranteed**' },
        { ko: '자체 미디어 1사 게재', en: 'Publication in one in-house media outlet' },
        { ko: '국내 SNS 배포 (X · 투데이채널)', en: 'Domestic SNS distribution (X · Today Channel)' },
        { ko: '성과 리포트', en: 'Performance report' }
      ]
    },
    {
      id: 'pro',
      no: '02',
      cat: { ko: '국내', en: 'Korea' },
      name: { ko: '국내 PR 프로', en: 'Korea PR Pro' },
      badge: { ko: '인기', en: 'Popular' },
      featured: true,
      price: 1100000,
      usd: 810,
      desc: { ko: '보도자료 작성까지 한 번에 — 가장 많이 선택하는 패키지', en: 'Writing included — the most chosen package' },
      features: [
        { ko: '국문 보도자료 작성', en: 'Korean press release writing' },
        { ko: '네이버 제휴 매체 5곳 이상 + 구글 뉴스 10곳 이상 게재 **보장**', en: '5+ Naver + 10+ Google News media placements **guaranteed**' },
        { ko: '자체 미디어 3사 게재 (CEO투데이 · AI투데이 · 블록체인투데이)', en: 'Three in-house outlets (CEO TODAY · AI TODAY · BLOCKCHAIN TODAY)' },
        { ko: 'SNS 3채널 배포 (X · LinkedIn · 투데이채널)', en: 'SNS distribution on three channels (X · LinkedIn · Today Channel)' },
        { ko: '성과 리포트', en: 'Performance report' }
      ]
    },
    {
      id: 'global-en',
      no: '03',
      cat: { ko: '글로벌', en: 'Global' },
      name: { ko: '글로벌 영문 PR', en: 'Global English PR' },
      badge: null,
      featured: false,
      price: 1800000,
      usd: 1330,
      desc: { ko: '영문 작성·번역 + 해외 영문 매체 약 400곳 게재', en: 'English writing and translation + ~400 overseas English media placements' },
      features: [
        { ko: '영문 보도자료 작성·번역', en: 'English press release writing and translation' },
        { ko: '국내(네이버 5곳 이상·구글 10곳 이상) + 해외 영문 매체 약 400곳 이상 게재 **보장** (단일 언어)', en: 'KR (5+ Naver · 10+ Google) + 400+ English global pickups **guaranteed**' },
        { ko: '영문 SNS 배포 (X · LinkedIn)', en: 'English SNS distribution (X · LinkedIn)' },
        { ko: '오픈·클릭 리포트', en: 'Open and click report' }
      ]
    },
    {
      id: 'full',
      no: '04',
      cat: { ko: '글로벌', en: 'Global' },
      name: { ko: '글로벌 7개국어 풀패키지', en: 'Global 7-Language Full Package' },
      badge: { ko: '프리미엄', en: 'Premium' },
      featured: false,
      price: 3500000,
      usd: 2590,
      desc: { ko: '네이버 10·구글 20 + 해외 7개 언어 400곳+, 자체 3사·SNS까지', en: '10 Naver · 20 Google + 400+ multilingual global pickups in 7 languages, three in-house outlets and SNS' },
      features: [
        { ko: '국내(네이버 10곳 이상·구글 20곳 이상) + 해외 7개 언어 매체 400곳 이상 게재 **보장**', en: 'KR (10+ Naver · 20+ Google) + 400+ multilingual global pickups **guaranteed**' },
        { ko: '7개 언어 현지화 배포 (EN · JA · ID · VI · TR · TH · ZH-TW)', en: 'Localized distribution in 7 languages (EN · JA · ID · VI · TR · TH · ZH-TW)' },
        { ko: '자체 미디어 3사 게재', en: 'Publication in three in-house outlets' },
        { ko: '국내외 SNS 풀배포', en: 'Full domestic and global SNS distribution' },
        { ko: '성과 리포트', en: 'Performance report' }
      ]
    }
  ],

  /* ---------------------------------------------------------------------
     연간 구독 패키지 (12개월 · 3종)
     --------------------------------------------------------------------- */
  annual: [
    {
      id: 'light',
      no: '01',
      cat: { ko: '연간 · 12개월', en: 'Annual · 12 months' },
      name: { ko: '라이트', en: 'Light' },
      term: { ko: '월 1건 · 연 12건', en: '1 / month · 12 / year' },
      badge: null,
      featured: false,
      monthly: 890000,
      yearly: 10680000,
      usdMonthly: 660,
      usdYearly: 7900,
      discountPct: 19,
      prepayPrice: 9612000,
      usdPrepay: 7100,
      desc: { ko: '한 달에 1건, 가장 가볍게 시작하는 연간 구독', en: 'One release a month — the lightest way to stay in the news' },
      features: [
        { ko: '국내 PR 프로 기준 (보도자료 작성 + 네이버 5곳 이상·구글 10곳 이상 게재 **보장**)', en: 'Korea PR Pro scope (writing + 5+ Naver · 10+ Google placements **guaranteed**)' },
        { ko: '자체 미디어 3사 게재', en: 'Publication in three in-house outlets' },
        { ko: 'SNS 3채널 배포 (X · LinkedIn · 투데이채널)', en: 'SNS distribution on three channels (X · LinkedIn · Today Channel)' },
        { ko: '건별 성과 리포트', en: 'Performance report for every release' }
      ]
    },
    {
      id: 'growth',
      no: '02',
      cat: { ko: '연간 · 12개월', en: 'Annual · 12 months' },
      name: { ko: '그로스', en: 'Growth' },
      term: { ko: '월 2건 · 연 24건', en: '2 / month · 24 / year' },
      badge: { ko: '인기', en: 'Popular' },
      featured: true,
      monthly: 1590000,
      yearly: 19080000,
      usdMonthly: 1170,
      usdYearly: 14100,
      discountPct: 28,
      prepayPrice: 17172000,
      usdPrepay: 12700,
      desc: { ko: '한 달 2건 + 분기별 글로벌 영문 PR', en: 'Two releases a month plus a global English release every quarter' },
      features: [
        { ko: '국내 PR 프로 기준 월 2건 (보도자료 작성 + 네이버 5곳 이상·구글 10곳 이상 게재 **보장**)', en: 'Two Korea PR Pro releases a month (writing + 5+ Naver · 10+ Google placements **guaranteed**)' },
        { ko: '분기별 글로벌 영문 PR (영문 작성·번역 + 해외 영문 매체 400곳 이상 게재 **보장**)', en: 'A global English release every quarter (writing/translation + 400+ overseas English media placements **guaranteed**)' },
        { ko: '자체 미디어 3사 게재 · SNS 3채널 배포', en: 'Three in-house outlets and three SNS channels' },
        { ko: '월간 리포트', en: 'Monthly report' }
      ]
    },
    {
      id: 'enterprise',
      no: '03',
      cat: { ko: '연간 · 12개월', en: 'Annual · 12 months' },
      name: { ko: '글로벌 엔터프라이즈', en: 'Global Enterprise' },
      term: { ko: '월 2~4건 · 연 36건', en: '2–4 / month · 36 / year' },
      badge: null,
      featured: false,
      monthly: 2900000,
      yearly: 34800000,
      usdMonthly: 2140,
      usdYearly: 25700,
      discountPct: 35,
      prepayPrice: 31320000,
      usdPrepay: 23100,
      desc: { ko: '국내(네이버 10·구글 20) + 해외 7개 언어 400곳+, 글로벌 커버리지를 상시로', en: '10 Naver · 20 Google + 400+ in 7 languages, always on' },
      features: [
        { ko: '글로벌 7개국어 풀패키지 범위 월 2~4건 (연 36건)', en: 'Two to four Global 7-language Full releases a month (36 a year)' },
        { ko: '국내(네이버 10곳 이상·구글 20곳 이상) + 해외 7개 언어 매체 400곳 이상 게재 **보장**', en: 'KR (10+ Naver · 20+ Google) + 400+ multilingual global media placements **guaranteed**' },
        { ko: '자체 미디어 3사 집중 노출', en: 'Focused exposure across three in-house outlets' },
        { ko: '글로벌 SNS 풀배포', en: 'Full global SNS distribution' },
        { ko: 'CEO 인터뷰 연 2회', en: 'Two CEO interviews a year' }
      ]
    }
  ],

  /* ---------------------------------------------------------------------
     선택 옵션 (단건·연간 공통)
     --------------------------------------------------------------------- */
  options: [
    {
      id: 'lang',
      no: '01',
      name: { ko: '추가 1개 언어 번역', en: 'Additional language translation' },
      price: 200000,
      unit: { ko: '/ 1개 언어', en: '/ language' },
      desc: { ko: '국→영·다국어 — 패키지에 언어를 하나 더할 때마다', en: 'Korean into English or other languages — per additional language' },
      hasCount: true,
      countLabel: { ko: '언어 수', en: 'Languages' }
    },
    {
      id: 'writing',
      no: '02',
      name: { ko: '보도자료 기획·작성 단독', en: 'Press release planning & writing only' },
      price: 300000,
      unit: { ko: '', en: '' },
      desc: { ko: '배포 없이 기획·작성만 의뢰하는 경우', en: 'Planning and writing only, without distribution' },
      hasCount: false
    }
  ],

  /* ---------------------------------------------------------------------
     UI 문구 (KO / EN) — 금액 표기·신청폼 선택지
     --------------------------------------------------------------------- */
  ui: {
    ko: {
      vat: 'VAT 별도',
      perMonth: '월',
      perYear: '연',
      approx: '약',
      cta: '이 패키지로 신청',
      choosePkg: '패키지를 선택해 주세요',
      groupSingle: '단건 패키지',
      groupAnnual: '연간 패키지 (12개월)',
      custom: '맞춤 견적 · 담당자 상담',
      annualOff: '단건 대비',
      countUnit: '개 언어',
      optNone: '없음',
      estCustom: '담당자 확인 후 안내',
      estPrepayOn: '선납 10% 할인 적용',
      estPrepayOff: '월간 정기결제 기준',
      optAddPrefix: '+'
    },
    en: {
      vat: 'VAT excluded',
      perMonth: '/ mo',
      perYear: 'yr',
      approx: 'approx.',
      cta: 'Apply with this package',
      choosePkg: 'Select a package',
      groupSingle: 'Single release',
      groupAnnual: 'Annual package (12 months)',
      custom: 'Custom quote · Talk to our team',
      annualOff: 'vs. single',
      countUnit: 'lang.',
      optNone: 'None',
      estCustom: 'Confirmed by our team',
      estPrepayOn: '10% prepay discount applied',
      estPrepayOff: 'Monthly billing',
      optAddPrefix: '+'
    }
  }
};
