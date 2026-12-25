/* ==========================================================================
   ABB PR — abbpr.kr 홈 (2026-12-25 리뉴얼)
   - KO/EN 전환, 4대 모듈 탭, 인터랙티브 세계지도(자체 내장 SVG) + 국가별 차트
   - 산업별 미디어 풀 필터, 문의 폼(공용 Google Apps Script intake.js), 카운터, 등장 효과
   데이터: assets/js/abb-data.js (2026-12-25 v4 기자 마스터 집계), assets/js/abb-land.js
   ========================================================================== */
(function () {
  'use strict';

  var D = window.ABB_DATA || null;
  var LAND = window.ABB_LAND || '';
  var docEl = document.documentElement;

  /* ------------------------------------------------------------------ *
   *  인라인 SVG 미니 국기 (유니코드 이모지 금지)
   * ------------------------------------------------------------------ */
  var UJ = '<rect width="24" height="16" fill="#012169"/>' +
    '<path d="M0 0l24 16M24 0L0 16" stroke="#fff" stroke-width="3.4"/>' +
    '<path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" stroke-width="1.5"/>' +
    '<path d="M12 0v16M0 8h24" stroke="#fff" stroke-width="5.2"/>' +
    '<path d="M12 0v16M0 8h24" stroke="#C8102E" stroke-width="2.8"/>';

  var FLAGS = {
    KR: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#fff"/>' +
      '<g transform="rotate(-45 12 8)"><circle cx="12" cy="8" r="3.4" fill="#0047A0"/>' +
      '<path d="M12 4.6A3.4 3.4 0 0 1 12 11.4 1.7 1.7 0 0 1 12 8 1.7 1.7 0 0 0 12 4.6Z" fill="#CD2E3A"/></g>' +
      '<g stroke="#1b1b1b" stroke-width=".75"><path d="M3.1 4.3l2.4-1.2M3.6 5.2l2.4-1.2M4.1 6.1l2.4-1.2"/>' +
      '<path d="M18.5 11.1l2.4-1.2M19 12l2.4-1.2M19.5 12.9l2.4-1.2"/>' +
      '<path d="M18.5 4.9l2.4 1.2M18 5.8l2.4 1.2M17.5 6.7l2.4 1.2"/>' +
      '<path d="M3.1 11.7l2.4 1.2M3.6 10.8l2.4 1.2M4.1 9.9l2.4 1.2"/></g></svg>',
    US: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#fff"/>' +
      '<g fill="#B22234"><rect width="24" height="1.23"/><rect y="2.46" width="24" height="1.23"/>' +
      '<rect y="4.92" width="24" height="1.23"/><rect y="7.38" width="24" height="1.23"/>' +
      '<rect y="9.85" width="24" height="1.23"/><rect y="12.31" width="24" height="1.23"/>' +
      '<rect y="14.77" width="24" height="1.23"/></g>' +
      '<rect width="10.6" height="8.6" fill="#3C3B6E"/>' +
      '<g fill="#fff"><circle cx="1.6" cy="1.4" r=".42"/><circle cx="3.6" cy="1.4" r=".42"/><circle cx="5.6" cy="1.4" r=".42"/>' +
      '<circle cx="7.6" cy="1.4" r=".42"/><circle cx="9.4" cy="1.4" r=".42"/><circle cx="2.6" cy="2.9" r=".42"/>' +
      '<circle cx="4.6" cy="2.9" r=".42"/><circle cx="6.6" cy="2.9" r=".42"/><circle cx="8.6" cy="2.9" r=".42"/>' +
      '<circle cx="1.6" cy="4.4" r=".42"/><circle cx="3.6" cy="4.4" r=".42"/><circle cx="5.6" cy="4.4" r=".42"/>' +
      '<circle cx="7.6" cy="4.4" r=".42"/><circle cx="9.4" cy="4.4" r=".42"/><circle cx="2.6" cy="5.9" r=".42"/>' +
      '<circle cx="4.6" cy="5.9" r=".42"/><circle cx="6.6" cy="5.9" r=".42"/><circle cx="8.6" cy="5.9" r=".42"/>' +
      '<circle cx="1.6" cy="7.2" r=".42"/><circle cx="3.6" cy="7.2" r=".42"/><circle cx="5.6" cy="7.2" r=".42"/>' +
      '<circle cx="7.6" cy="7.2" r=".42"/><circle cx="9.4" cy="7.2" r=".42"/></g></svg>',
    GB: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false">' + UJ + '</svg>',
    MY: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#fff"/>' +
      '<g fill="#CC1B29"><rect width="24" height="1.14"/><rect y="2.29" width="24" height="1.14"/>' +
      '<rect y="4.57" width="24" height="1.14"/><rect y="6.86" width="24" height="1.14"/>' +
      '<rect y="9.14" width="24" height="1.14"/><rect y="11.43" width="24" height="1.14"/>' +
      '<rect y="13.71" width="24" height="1.14"/></g>' +
      '<rect width="12.8" height="9.14" fill="#010066"/>' +
      '<circle cx="4.5" cy="4.57" r="2.5" fill="#FFCC00"/><circle cx="5.5" cy="4.57" r="2.05" fill="#010066"/>' +
      '<path d="M8.7 2.6l.58 1.35 1.45.13-1.1.95.33 1.43-1.26-.76-1.26.76.33-1.43-1.1-.95 1.45-.13z" fill="#FFCC00"/></svg>',
    SG: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#fff"/>' +
      '<rect width="24" height="8" fill="#EF3340"/><circle cx="5.3" cy="4" r="2.45" fill="#fff"/>' +
      '<circle cx="6.6" cy="4" r="2.05" fill="#EF3340"/>' +
      '<g fill="#fff"><circle cx="8.5" cy="2.6" r=".42"/><circle cx="9.6" cy="3.6" r=".42"/>' +
      '<circle cx="9.2" cy="5" r=".42"/><circle cx="7.7" cy="5.4" r=".42"/><circle cx="7.1" cy="3.5" r=".42"/></g></svg>',
    AU: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#012169"/>' +
      '<g transform="scale(.5)">' + UJ + '</g>' +
      '<g fill="#fff"><path d="M6 12.4l.5 1.3 1.4.1-1.1.8.4 1.4-1.2-.8-1.2.8.4-1.4-1.1-.8 1.4-.1z"/>' +
      '<circle cx="17.6" cy="4.2" r=".55"/><circle cx="19.6" cy="7.6" r=".55"/><circle cx="16.6" cy="9.6" r=".55"/>' +
      '<circle cx="14.8" cy="6.4" r=".55"/><circle cx="19.2" cy="12.2" r=".7"/></g></svg>',
    JP: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#fff"/>' +
      '<circle cx="12" cy="8" r="3.7" fill="#BC002D"/></svg>',
    IN: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#fff"/>' +
      '<rect width="24" height="5.33" fill="#FF9933"/><rect y="10.67" width="24" height="5.33" fill="#138808"/>' +
      '<circle cx="12" cy="8" r="1.95" fill="none" stroke="#000080" stroke-width=".5"/>' +
      '<g stroke="#000080" stroke-width=".35"><path d="M12 6.05v3.9M10.1 8h3.8M10.6 6.55l2.8 2.9M13.4 6.55l-2.8 2.9"/></g>' +
      '<circle cx="12" cy="8" r=".35" fill="#000080"/></svg>',
    ID: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#fff"/>' +
      '<rect width="24" height="8" fill="#CE1126"/></svg>',
    NZ: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#012169"/>' +
      '<g transform="scale(.5)">' + UJ + '</g>' +
      '<g fill="#C8102E" stroke="#fff" stroke-width=".3"><circle cx="18.2" cy="5.4" r=".8"/>' +
      '<circle cx="15.6" cy="8.4" r=".8"/><circle cx="19.4" cy="10" r=".8"/><circle cx="17.2" cy="12.6" r=".8"/></g></svg>',
    CA: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#fff"/>' +
      '<rect width="6" height="16" fill="#D80621"/><rect x="18" width="6" height="16" fill="#D80621"/>' +
      '<path d="M12 2.9l.95 2.05 1.75-.8-.7 2.35 1.75 1.3-2.05.5.35 2.35-2.05-1.4-2.05 1.4.35-2.35-2.05-.5 1.75-1.3-.7-2.35 1.75.8z" fill="#D80621"/></svg>',
    TH: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#A51931"/>' +
      '<rect y="2.67" width="24" height="10.66" fill="#F4F5F8"/><rect y="5.33" width="24" height="5.34" fill="#2D2A4A"/></svg>',
    PH: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#0038A8"/>' +
      '<rect y="8" width="24" height="8" fill="#CE1126"/><path d="M0 0l9.2 8L0 16z" fill="#fff"/>' +
      '<circle cx="3.1" cy="8" r="1.5" fill="#FCD116"/>' +
      '<g fill="#FCD116"><circle cx="5.2" cy="2.6" r=".5"/><circle cx="5.2" cy="13.4" r=".5"/><circle cx="8" cy="8" r=".5"/></g></svg>',
    AE: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#fff"/>' +
      '<rect x="6" width="18" height="5.33" fill="#00732F"/><rect x="6" y="10.67" width="18" height="5.33" fill="#000"/>' +
      '<rect width="6" height="16" fill="#EF3340"/></svg>',
    VN: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#DA251D"/>' +
      '<path d="M12 3.6l1.35 3.05 3.3.27-2.5 2.15.78 3.23L12 10.6l-2.93 1.7.78-3.23-2.5-2.15 3.3-.27z" fill="#FFDE00"/></svg>',
    ES: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#AA151B"/>' +
      '<rect y="4" width="24" height="8" fill="#F1BF00"/>' +
      '<rect x="6.4" y="6.2" width="2.6" height="3.6" rx=".3" fill="#AA151B"/>' +
      '<rect x="6.9" y="6.7" width="1.6" height="1.4" fill="#F1BF00"/>' +
      '<rect x="7.55" y="5.5" width=".3" height="4.6" fill="#AA151B"/></svg>',
    DE: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#000"/>' +
      '<rect y="5.33" width="24" height="5.34" fill="#DD0000"/><rect y="10.67" width="24" height="5.33" fill="#FFCE00"/></svg>',
    CN: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#DE2910"/>' +
      '<path d="M4.2 2.4l.95 1.95 2.15.3-1.55 1.5.37 2.15-1.92-1.02-1.92 1.02.37-2.15-1.55-1.5 2.15-.3z" fill="#FFDE00"/>' +
      '<g fill="#FFDE00"><circle cx="9.4" cy="2.2" r=".55"/><circle cx="10.8" cy="4" r=".55"/>' +
      '<circle cx="10.8" cy="6.2" r=".55"/><circle cx="9.4" cy="8" r=".55"/></g></svg>',
    FR: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="8" height="16" fill="#0055A4"/>' +
      '<rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#EF4135"/></svg>',
    TW: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#FE0000"/>' +
      '<rect width="12" height="8" fill="#000095"/><circle cx="6" cy="4" r="2.2" fill="#fff"/>' +
      '<g stroke="#fff" stroke-width=".45"><path d="M6 1.8v4.4M3.8 4h4.4M4.45 2.45l3.1 3.1M7.55 2.45l-3.1 3.1"/></g>' +
      '<circle cx="6" cy="4" r=".9" fill="#000095"/></svg>',
    BR: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#009C3B"/>' +
      '<path d="M12 1.6 22 8l-10 6.4L2 8z" fill="#FFDF00"/><circle cx="12" cy="8" r="3" fill="#002776"/>' +
      '<path d="M9.4 7.1c1.7-.5 3.6-.3 5.3.9" stroke="#fff" stroke-width=".55" fill="none"/></svg>',
    TR: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="24" height="16" fill="#E30A17"/>' +
      '<circle cx="8.6" cy="8" r="3.4" fill="#fff"/><circle cx="9.8" cy="8" r="2.7" fill="#E30A17"/>' +
      '<path d="M15.4 6.3 15.78 7.47 17.02 7.47 16.02 8.2 16.4 9.38 15.4 8.65 14.4 9.38 14.78 8.2 13.78 7.47 15.02 7.47z" fill="#fff"/></svg>',
    MX: '<svg viewBox="0 0 24 16" aria-hidden="true" focusable="false"><rect width="8" height="16" fill="#006847"/>' +
      '<rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#CE1126"/>' +
      '<circle cx="12" cy="8" r="1.7" fill="none" stroke="#8a6d3b" stroke-width=".6"/><circle cx="12" cy="8" r=".55" fill="#6b4f1d"/></svg>'
  };

  function flagMarkup(code) { return FLAGS[code] || ''; }

  function paintFlags(scope) {
    var els = (scope || document).querySelectorAll('[data-flag]');
    Array.prototype.forEach.call(els, function (el) {
      if (el.getAttribute('data-flag-painted') === '1') return;
      var code = el.getAttribute('data-flag');
      el.innerHTML = flagMarkup(code);
      el.setAttribute('data-flag-painted', '1');
    });
  }

  /* ------------------------------------------------------------------ *
   *  언어 (KO / EN) — [data-en] 텍스트, [data-en-html], [data-en-aria], [data-en-ph]
   * ------------------------------------------------------------------ */
  var META = {
    ko: {
      title: 'ABB PR | 7,426명 검증 기자 네트워크 · 59개국 글로벌 PR 인텔리전스',
      desc: '주식회사 ABB(ABB PR)는 국내 1,928명·해외 59개국 5,498명, 총 7,426명의 검증 기자 네트워크와 AI 기반 PR 인텔리전스를 결합한 글로벌 PR 플랫폼입니다. 7개 언어 현지화 배포와 도달·오픈·기사화 성과 리포트까지 한 팀이 수행합니다.'
    },
    en: {
      title: 'ABB PR | 7,426 Verified Journalists in 59 Countries — Global PR Intelligence',
      desc: 'ABB PR combines a verified network of 7,426 journalists — 1,928 in Korea and 5,498 across 59 countries — with AI-powered PR intelligence: localization in 7 languages, 1:1 distribution, and delivery-to-coverage reporting.'
    }
  };

  var T = {
    ko: {
      all: '전체',
      people: '명',
      reporters: '기자',
      overseasKicker: 'GLOBAL NETWORK',
      allName: '해외 59개국·지역',
      allSub: '5,498명 해외 기자 네트워크',
      ofTotal: '전체 7,426명 중',
      shareOverseas: function (p) { return '해외 네트워크의 ' + p + '%'; },
      shareTotal: function (p) { return '전체 7,426명의 ' + p + '%'; },
      shareKorea: function (p) { return '전체 7,426명의 ' + p + '%'; },
      hubBadge: 'SEOUL HUB',
      hubKicker: 'SEOUL HUB · KOREA',
      hubOutlets: '국내 매체',
      hubOutletsUnit: '곳',
      hubSectors: '국내 주요 분야',
      hubChip: '대한민국',
      langLabel: '배포 언어',
      sectorsLabel: '주요 분야',
      outletsLabel: '주요 매체',
      tiersLabel: '매체 등급 표기',
      allTop: '상위 국가',
      allLangs: '7개 언어 현지화 배포',
      allLangsList: 'EN · JA · ID · VI · TR · TH · ZH-TW',
      globalMediaNote: '전 세계 대상 글로벌 미디어 115명 포함',
      privacyNote: '개인정보(기자 성명·이메일)는 공개하지 않습니다.',
      asOf: '집계 기준 2026. 12. 25. · ABB PR 기자 마스터 v4',
      countryKicker: 'COUNTRY · MEDIA DATABASE',
      inNetwork: '해외 네트워크',
      hubs: '서울 허브',
      hubLabel: '서울 허브 · 국내 1,928명',
      mapAria: 'ABB PR 글로벌 기자 네트워크 세계지도 — 국가를 누르면 상세가 표시됩니다',
      chipsAria: '국가 선택',
      barTitle: '국가별 기자 네트워크 — 대한민국 1위 · 해외 주요 16개국',
      barSub: '막대를 누르면 지도와 상세 패널이 해당 국가로 이동합니다',
      allListSummary: '전체 59개국 목록 보기',
      allListCount: '59개국 5,383명 + 글로벌 미디어 115명',
      allListNote: '국가명 옆 숫자는 해당 국가의 해외 발송가능 기자 수이며, 글로벌 미디어(115명)는 국가 구분 없이 별도로 포함됩니다.',
      secKicker: 'INDUSTRY COVERAGE',
      secDom: '국내',
      secOv: '해외',
      secTotal: '전체 7,426명',
      secShare: '전체의',
      secOutlets: '이 분야 주요 매체',
      sectorNote: '기자 마스터 v4의 부서/분야·타겟분류를 기준으로 자동 분류한 집계입니다. 한 기자가 여러 분야에 걸쳐 있으면 대표 분야 하나로 셉니다.',
      legendHub: '서울 허브',
      legendNode: '해외 기자 네트워크',
      legendArc: '서울 → 거점 배포 라인',
      legendSize: '원 크기 = 검증 기자 수',
      formErr: '필수 항목을 확인해 주세요. 개인정보 수집·이용 동의도 함께 확인해 주세요.',
      formSending: '전송 중입니다…',
      formSent: '문의가 접수되었습니다. 남겨 주신 연락처로 영업일 기준 회신드립니다.',
      formFail: '전송이 확인되지 않았습니다. 잠시 후 다시 시도하시거나 info@abbpr.kr 으로 보내 주세요.',
      formBtn: '배포 문의 보내기'
    },
    en: {
      all: 'All',
      people: '',
      reporters: 'journalists',
      overseasKicker: 'GLOBAL NETWORK',
      allName: '59 countries worldwide',
      allSub: '5,498 overseas journalists',
      ofTotal: 'of 7,426 total',
      shareOverseas: function (p) { return p + '% of the overseas network'; },
      shareTotal: function (p) { return p + '% of all 7,426 journalists'; },
      shareKorea: function (p) { return p + '% of all 7,426 journalists'; },
      hubBadge: 'SEOUL HUB',
      hubKicker: 'SEOUL HUB · KOREA',
      hubOutlets: 'Media outlets in Korea',
      hubOutletsUnit: 'outlets',
      hubSectors: 'Leading beats in Korea',
      hubChip: 'South Korea',
      langLabel: 'Language',
      sectorsLabel: 'Top sectors',
      outletsLabel: 'Top outlets',
      tiersLabel: 'Media tier records',
      allTop: 'Top countries',
      allLangs: 'Localized into 7 languages',
      allLangsList: 'EN · JA · ID · VI · TR · TH · ZH-TW',
      globalMediaNote: 'Includes 115 global media outlets',
      privacyNote: 'Individual journalist names and emails are not shown.',
      asOf: 'Data as of 25 Dec 2026 · ABB PR Journalist Master v4',
      countryKicker: 'COUNTRY · MEDIA DATABASE',
      inNetwork: 'overseas network',
      hubs: 'Seoul hub',
      hubLabel: 'Seoul hub · 1,928 in Korea',
      mapAria: 'ABB PR global journalist network map — select a country for details',
      chipsAria: 'Select a country',
      barTitle: 'Journalists by country — Korea No.1 · top 16 overseas markets',
      barSub: 'Select a bar to move the map and detail panel to that country',
      allListSummary: 'View all 59 countries',
      allListCount: '5,383 in 59 countries + 115 global media',
      allListNote: 'Numbers show overseas journalists available for distribution in each country. 115 global media outlets are counted separately, not by country.',
      secKicker: 'INDUSTRY COVERAGE',
      secDom: 'Korea',
      secOv: 'Overseas',
      secTotal: 'of 7,426 total',
      secShare: 'Share of total',
      secOutlets: 'Leading outlets in this pool',
      sectorNote: 'Aggregated by automatically classifying the beat and target fields of Journalist Master v4. Each journalist is counted once under their primary beat.',
      legendHub: 'Seoul hub',
      legendNode: 'Overseas journalist network',
      legendArc: 'Seoul → market distribution line',
      legendSize: 'Circle size = verified journalists',
      formErr: 'Please check the required fields and the privacy consent.',
      formSending: 'Sending…',
      formSent: 'Thank you — your inquiry has been received. We will reply within one business day.',
      formFail: 'We could not confirm the delivery. Please try again, or email info@abbpr.kr.',
      formBtn: 'Send inquiry'
    }
  };

  function Tt() { return T[state.lang]; }

  var state = {
    lang: 'ko',
    country: 'ALL',
    sector: 'it'
  };

  function fmt(n) { return Number(n).toLocaleString('en-US'); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function applyLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'ko';
    docEl.setAttribute('lang', state.lang === 'en' ? 'en' : 'ko');

    $$('[data-en]').forEach(function (el) {
      if (el.getAttribute('data-ko') === null) el.setAttribute('data-ko', el.textContent);
      el.textContent = state.lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-ko');
    });
    $$('[data-en-html]').forEach(function (el) {
      if (el.getAttribute('data-ko-html') === null) el.setAttribute('data-ko-html', el.innerHTML);
      el.innerHTML = state.lang === 'en' ? el.getAttribute('data-en-html') : el.getAttribute('data-ko-html');
    });
    $$('[data-en-aria]').forEach(function (el) {
      if (el.getAttribute('data-ko-aria') === null) el.setAttribute('data-ko-aria', el.getAttribute('aria-label') || '');
      el.setAttribute('aria-label', state.lang === 'en' ? el.getAttribute('data-en-aria') : el.getAttribute('data-ko-aria'));
    });
    $$('[data-en-ph]').forEach(function (el) {
      if (el.getAttribute('data-ko-ph') === null) el.setAttribute('data-ko-ph', el.getAttribute('placeholder') || '');
      el.setAttribute('placeholder', state.lang === 'en' ? el.getAttribute('data-en-ph') : el.getAttribute('data-ko-ph'));
    });

    $$('.lang__btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    var m = META[state.lang];
    document.title = m.title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', m.desc);

    paintFlags();
    renderNetwork();
    renderSectors();
  }

  /* ------------------------------------------------------------------ *
   *  헤더 · 모바일 메뉴
   * ------------------------------------------------------------------ */
  var header = document.getElementById('siteHeader');
  var lastY = -1;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (y === lastY) return;
    lastY = y;
    if (header) header.classList.toggle('is-scrolled', y > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  function setNav(open) {
    if (!nav || !burger) return;
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('nav-open', open);
  }
  if (burger) {
    burger.addEventListener('click', function () { setNav(!nav.classList.contains('is-open')); });
  }
  if (nav) {
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav && nav.classList.contains('is-open')) setNav(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 980 && nav && nav.classList.contains('is-open')) setNav(false);
  });

  /* ------------------------------------------------------------------ *
   *  언어 토글
   * ------------------------------------------------------------------ */
  try {
    var saved = window.localStorage.getItem('abbpr-lang');
    if (saved === 'en' || saved === 'ko') state.lang = saved;
  } catch (e) { /* ignore */ }

  $$('.lang__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.getAttribute('data-lang');
      if (lang === state.lang) return;
      try { window.localStorage.setItem('abbpr-lang', lang); } catch (e) { /* ignore */ }
      applyLang(lang);
    });
  });

  /* ------------------------------------------------------------------ *
   *  등장 효과 + 숫자 카운터
   * ------------------------------------------------------------------ */
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initReveal() {
    var items = $$('[data-reveal]');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = parseInt(el.getAttribute('data-delay') || '0', 10);
          window.setTimeout(function () { el.classList.add('is-in'); }, delay);
          io.unobserve(el);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    items.forEach(function (el) { io.observe(el); });
  }

  function runCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduceMotion) { el.textContent = fmt(target); return; }
    var duration = 1200, start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(target * eased));
      if (p < 1) window.requestAnimationFrame(tick);
      else el.textContent = fmt(target);
    }
    window.requestAnimationFrame(tick);
  }

  function initCounters() {
    var counters = $$('[data-count]');
    if (!counters.length) return;
    if (!('IntersectionObserver' in window)) { counters.forEach(runCounter); return; }
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { runCounter(entry.target); cio.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ------------------------------------------------------------------ *
   *  4대 핵심 모듈 탭
   * ------------------------------------------------------------------ */
  function initTabs() {
    var tablist = $('.mod-tabs');
    if (!tablist) return;
    var tabs = $$('.mod-tab', tablist);
    function activate(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.setAttribute('tabindex', on ? '0' : '-1');
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { activate(tab, false); });
    });
    tablist.addEventListener('keydown', function (e) {
      var idx = tabs.indexOf(document.activeElement);
      if (idx < 0) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        var next = tabs[(idx + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        activate(next, true);
      }
    });
  }

  /* ------------------------------------------------------------------ *
   *  글로벌 커버리지 — 세계지도 · 칩 · 상세 · 국가 차트 · 전체 목록
   * ------------------------------------------------------------------ */
  function countryByCode(code) {
    if (!D) return null;
    for (var i = 0; i < D.countries.length; i++) if (D.countries[i].code === code) return D.countries[i];
    return null;
  }

  function labelAnchor(code) {
    // [anchor, mode] — 라벨이 겹치지 않도록 동아시아 밀집 지역만 조정
    if (code === 'TH') return ['end', 'left'];
    if (code === 'MY') return ['end', 'left'];
    if (code === 'VN') return ['start', 'right'];
    if (code === 'NZ') return ['middle', 'above'];
    return ['middle', 'below'];
  }

  function renderChips() {
    var el = $('#netChips');
    if (!el || !D) return;
    var s = Tt();
    var html = '<button type="button" class="net-chip net-chip--all' + (state.country === 'ALL' ? ' is-active' : '') +
      '" data-code="ALL" aria-pressed="' + (state.country === 'ALL') + '">' + esc(s.all) + ' <b>' + fmt(D.totals.overseas) + '</b></button>';
    var hubOn = state.country === 'KR';
    html += '<button type="button" class="net-chip net-chip--hub' + (hubOn ? ' is-active' : '') +
      '" data-code="KR" aria-pressed="' + hubOn + '" aria-label="' + esc(s.hubChip + ' ' + fmt(D.hub.n)) + '">' +
      '<span class="flag flag--sm" data-flag="KR"></span><span>' + esc(s.hubChip) + '</span><b>' + fmt(D.hub.n) + '</b></button>';
    D.countries.forEach(function (c) {
      var on = state.country === c.code;
      var name = state.lang === 'en' ? c.en : c.ko;
      html += '<button type="button" class="net-chip' + (on ? ' is-active' : '') + '" data-code="' + c.code +
        '" aria-pressed="' + on + '" aria-label="' + esc(name + ' ' + fmt(c.n)) + '">' +
        '<span class="flag flag--sm" data-flag="' + c.code + '"></span><span>' + c.code + '</span><b>' + fmt(c.n) + '</b></button>';
    });
    el.innerHTML = html;
    el.setAttribute('aria-label', s.chipsAria);
    paintFlags(el);
  }

  function renderMap() {
    var el = $('#netMap');
    if (!el || !D) return;
    var s = Tt();
    var sel = state.country;
    var narrow = window.matchMedia && window.matchMedia('(max-width: 720px)').matches;
    var hub = D.hub;
    var rmul = narrow ? 1.3 : 1;

    var graticule = 'M122.1 0V500M244.7 0V500M367.2 0V500M489.7 0V500M612.1 0V500M734.6 0V500M857.1 0V500' +
      'M0 113.4H1000M0 248.5H1000M0 345.1H1000M0 441.7H1000';

    var arcs = '';
    var nodes = '';
    var sorted = D.countries.slice().sort(function (a, b) { return b.n - a.n; });

    sorted.forEach(function (c) {
      var dx = c.x - hub.x, dy = c.y - hub.y;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var lift = Math.min(150, Math.max(22, dist * 0.26));
      var cx = (hub.x + c.x) / 2;
      var cy = (hub.y + c.y) / 2 - lift;
      var on = sel === c.code;
      arcs += '<path class="abb-arc' + (on ? ' is-active' : '') + (sel !== 'ALL' && !on ? ' is-dim' : '') +
        '" data-code="' + c.code + '" d="M' + hub.x + ' ' + hub.y + 'Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + c.x + ' ' + c.y + '"/>';
    });

    sorted.forEach(function (c) {
      var r = Math.max(9.5, 6 + Math.sqrt(c.n) * 0.5) * rmul;
      var on = sel === c.code;
      var name = state.lang === 'en' ? c.en : c.ko;
      var fs = Math.max(9.2, Math.min(15.5, r * 0.68));
      var ty = c.y + fs * 0.35;
      var an = labelAnchor(c.code);
      var lx = c.x, ly = c.y + r + 12, anchor = an[0];
      if (an[1] === 'left') { lx = c.x - r - 5; ly = c.y + 4; }
      else if (an[1] === 'right') { lx = c.x + r + 5; ly = c.y + 4; }
      else if (an[1] === 'above') { ly = c.y - r - 6; }
      var cls = 'abb-node' + (on ? ' is-active' : '') + (sel !== 'ALL' && !on ? ' is-dim' : '');
      nodes += '<g class="' + cls + '" data-code="' + c.code + '"' + (narrow ? '' :
        ' tabindex="0" role="button" aria-label="' + esc(name + ' · ' + fmt(c.n)) + '"') + '>' +
        '<circle class="abb-node__halo" cx="' + c.x + '" cy="' + c.y + '" r="' + (r + 7) + '"/>' +
        '<circle class="abb-node__pin" cx="' + c.x + '" cy="' + c.y + '" r="' + r.toFixed(1) + '"/>' +
        (narrow ? '' : '<text class="abb-node__n" x="' + c.x + '" y="' + ty.toFixed(1) + '" font-size="' + fs.toFixed(1) + '">' + fmt(c.n) + '</text>') +
        (narrow ? '' : '<text class="abb-node__lbl" x="' + lx + '" y="' + ly + '" text-anchor="' + anchor + '" font-size="13">' + esc(c.code) + '</text>') +
        '</g>';
    });

    var hubOn = sel === 'KR';
    var hubEl = '<g class="abb-hub abb-hub--click' + (hubOn ? ' is-active' : '') + '" data-code="KR" role="button" tabindex="0" aria-label="' + esc(s.hubChip + ' · ' + fmt(hub.n)) + '">' +
      '<circle class="abb-hub__pulse" cx="' + hub.x + '" cy="' + hub.y + '" r="' + (narrow ? 22 : 19) + '"/>' +
      '<circle class="abb-hub__dot" cx="' + hub.x + '" cy="' + hub.y + '" r="' + (narrow ? 16 : 15) + '"/>' +
      (narrow ? '' : '<text class="abb-hub__code" x="' + hub.x + '" y="' + (hub.y + 4.5) + '" font-size="11.5">KR</text>' +
        '<text class="abb-hub__lbl" x="' + hub.x + '" y="' + (hub.y - 26) + '" font-size="13.5">' + esc(s.hubs) + '</text>') +
      '</g>';

    var svg = '<svg viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(s.mapAria) + '">' +
      '<defs><linearGradient id="abbSea" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#fbfdff"/><stop offset="1" stop-color="#e9eefb"/></linearGradient></defs>' +
      '<rect x="0" y="0" width="1000" height="500" fill="url(#abbSea)" rx="12"/>' +
      '<path class="abb-grat" d="' + graticule + '"/>' +
      '<path class="abb-land" d="' + LAND + '"/>' +
      '<g class="abb-arcs">' + arcs + '</g>' +
      '<g class="abb-nodes">' + nodes + '</g>' +
      hubEl + '</svg>';
    el.innerHTML = svg;
  }

  function sectorName(sec, lang) { return lang === 'en' ? sec.en : sec.ko; }

  function renderDetail() {
    var el = $('#netDetail');
    if (!el || !D) return;
    var s = Tt();
    var lang = state.lang;
    var html;

    if (state.country === 'ALL') {
      var top = D.countries.slice(0, 5);
      var max = top[0].n;
      html = '<div class="nd__kicker">' + esc(s.overseasKicker) + '</div>' +
        '<div class="nd__top" style="margin-top:12px">' +
        '<span class="flag flag--lg" data-flag="KR"></span>' +
        '<div class="nd__name">' + esc(s.allName) + '<span>' + esc(s.allSub) + '</span></div></div>' +
        '<div class="nd__count"><strong>' + fmt(D.totals.overseas) + '</strong><em>' + (lang === 'en' ? 'journalists' : '명') + ' · ' + esc(s.ofTotal) + '</em></div>' +
        '<div class="nd__share"><div class="nd__share-track"><i style="width:' + (D.totals.overseas / D.totals.total * 100).toFixed(1) + '%"></i></div>' +
        '<p>' + esc(s.shareTotal((D.totals.overseas / D.totals.total * 100).toFixed(1))) + '</p></div>' +
        '<div class="nd__lang"><b>' + esc(s.langLabel) + '</b> ' + esc(s.allLangsList) + '</div>' +
        '<div class="nd__block"><h4>' + esc(s.allTop) + '</h4><div class="nd__alllist">' +
        top.map(function (c) {
          return '<div class="nd__allrow"><span class="flag flag--sm" data-flag="' + c.code + '"></span>' +
            '<span>' + esc(lang === 'en' ? c.en : c.ko) + '</span><b>' + fmt(c.n) + '</b></div>' +
            '<div class="nd__allrow"><span></span><i><em style="width:' + (c.n / max * 100).toFixed(1) + '%"></em></i></div>';
        }).join('') + '</div></div>' +
        '<div class="nd__note">' + esc(s.globalMediaNote) + '<br>' + esc(s.asOf) + '</div>';
    } else if (state.country === 'KR') {
      var hub = D.hub;
      var shareK = (hub.n / D.totals.total * 100).toFixed(1);
      html = '<div class="nd__kicker">' + esc(s.hubKicker) + '</div>' +
        '<div class="nd__top" style="margin-top:12px"><span class="flag flag--lg" data-flag="KR"></span>' +
        '<div class="nd__name">' + esc(lang === 'en' ? hub.en : hub.ko) + '<span>' + esc(lang === 'en' ? hub.ko : hub.en) + ' · KR</span></div></div>' +
        '<div class="nd__count"><strong>' + fmt(hub.n) + '</strong><em>' + (lang === 'en' ? 'journalists' : '명') + '</em></div>' +
        '<div class="nd__share"><div class="nd__share-track"><i style="width:' + shareK + '%"></i></div>' +
        '<p>' + esc(s.shareKorea(shareK)) + '</p></div>' +
        '<div class="nd__lang"><b>' + esc(s.langLabel) + '</b> ' + esc(lang === 'en' ? 'Korean' : hub.lang) + '</div>' +
        '<div class="nd__block"><h4>' + esc(s.hubSectors) + '</h4><div class="nd__secs">' +
        (D.hubDomesticSectors || []).slice(0, 5).map(function (x) {
          return '<div class="nd__sec"><i></i>' + esc(lang === 'en' ? x.en : x.ko) + '<b>' + fmt(x.n) + '</b></div>';
        }).join('') + '</div></div>' +
        '<div class="nd__block"><h4>' + esc(s.hubOutlets) + '</h4><div class="nd__tiers"><span>' + fmt(D.totals.outletsDomestic) + ' ' + esc(s.hubOutletsUnit) + '</span></div></div>' +
        '<div class="nd__note">' + esc(s.privacyNote) + '<br>' + esc(s.asOf) + '</div>';
    } else {
      var c = countryByCode(state.country);
      if (!c) { state.country = 'ALL'; return renderDetail(); }
      var name = lang === 'en' ? c.en : c.ko;
      var sub = lang === 'en' ? c.ko : c.en;
      var share = (c.n / D.totals.overseas * 100).toFixed(1);
      html = '<div class="nd__kicker">' + esc(s.countryKicker) + '</div>' +
        '<div class="nd__top" style="margin-top:12px"><span class="flag flag--lg" data-flag="' + c.code + '"></span>' +
        '<div class="nd__name">' + esc(name) + '<span>' + esc(sub) + ' · ' + c.code + '</span></div></div>' +
        '<div class="nd__count"><strong>' + fmt(c.n) + '</strong><em>' + (lang === 'en' ? 'journalists' : '명') + '</em></div>' +
        '<div class="nd__share"><div class="nd__share-track"><i style="width:' + Math.min(100, c.n / D.countries[0].n * 100).toFixed(1) + '%"></i></div>' +
        '<p>' + esc(s.shareOverseas(share)) + '</p></div>' +
        '<div class="nd__lang"><b>' + esc(s.langLabel) + '</b> ' + esc(c.lang) + ' · ' + esc(c.langKo) + '</div>' +
        '<div class="nd__block"><h4>' + esc(s.sectorsLabel) + '</h4><div class="nd__secs">' +
        c.sectors.map(function (x) {
          return '<div class="nd__sec"><i></i>' + esc(lang === 'en' ? x.en : x.ko) + '<b>' + fmt(x.n) + '</b></div>';
        }).join('') + '</div></div>' +
        '<div class="nd__block"><h4>' + esc(s.outletsLabel) + '</h4><ul class="nd__outlets">' +
        c.outlets.map(function (o) {
          return '<li><span>' + esc(o.o) + '</span><b>' + fmt(o.n) + '</b></li>';
        }).join('') + '</ul></div>';
      var gk = ['T1', 'A', 'B', 'T2', 'C', 'T3'].filter(function (k) { return c.grade && c.grade[k]; });
      if (gk.length) {
        html += '<div class="nd__block"><h4>' + esc(s.tiersLabel) + '</h4><div class="nd__tiers">' +
          gk.map(function (k) { return '<span>' + k + ' ' + fmt(c.grade[k]) + '</span>'; }).join('') + '</div></div>';
      }
      html += '<div class="nd__note">' + esc(s.privacyNote) + '</div>';
    }
    el.innerHTML = html;
    paintFlags(el);
  }

  function renderBars() {
    var el = $('#netBars');
    if (!el || !D) return;
    var lang = state.lang;
    var s = Tt();
    var max = Math.max(D.hub.n, D.countries[0].n);
    var hubOn = state.country === 'KR';
    var html = '<button type="button" class="net-bar net-bar--hub' + (hubOn ? ' is-active' : '') + '" data-code="KR"' +
      ' aria-pressed="' + hubOn + '" aria-label="' + esc(s.hubChip + ' ' + fmt(D.hub.n)) + '">' +
      '<span class="net-bar__id"><span class="flag flag--sm" data-flag="KR"></span>' +
      '<span>' + esc(s.hubChip) + '</span><span class="net-bar__code">KR</span>' +
      '<span class="net-bar__badge">' + esc(s.hubBadge) + '</span></span>' +
      '<span class="net-bar__track" aria-hidden="true"><i style="width:' + (D.hub.n / max * 100).toFixed(2) + '%"></i></span>' +
      '<span class="net-bar__n">' + fmt(D.hub.n) + '</span></button>';
    html += D.countries.map(function (c) {
      var on = state.country === c.code;
      var name = lang === 'en' ? c.en : c.ko;
      return '<button type="button" class="net-bar' + (on ? ' is-active' : '') + '" data-code="' + c.code +
        '" aria-pressed="' + on + '" aria-label="' + esc(name + ' ' + fmt(c.n)) + '">' +
        '<span class="net-bar__id"><span class="flag flag--sm" data-flag="' + c.code + '"></span>' +
        '<span>' + esc(name) + '</span><span class="net-bar__code">' + c.code + '</span></span>' +
        '<span class="net-bar__track" aria-hidden="true"><i style="width:' + (c.n / max * 100).toFixed(2) + '%"></i></span>' +
        '<span class="net-bar__n">' + fmt(c.n) + '</span></button>';
    }).join('');
    el.innerHTML = html;
    paintFlags(el);
  }

  function renderAllList() {
    var el = $('#netAllGrid');
    if (!el || !D) return;
    var lang = state.lang;
    el.innerHTML = D.allCountries.map(function (c) {
      var name = lang === 'en' ? c.en : c.ko;
      var flag = c.code ? '<span class="flag flag--sm" data-flag="' + c.code + '"></span>' : '';
      return '<li>' + flag + '<span>' + esc(name) + '</span><b>' + fmt(c.n) + '</b></li>';
    }).join('');
    paintFlags(el);
    var sm = $('#netAllSummary');
    if (sm) {
      var s = Tt();
      sm.textContent = s.allListSummary;
    }
    var sc = $('#netAllCount');
    if (sc) sc.textContent = Tt().allListCount;
    var nt = $('#netAllNote');
    if (nt) nt.textContent = Tt().allListNote;
  }

  function renderLegend() {
    var el = $('#netLegend');
    if (!el) return;
    var s = Tt();
    el.innerHTML = '<span><i class="lg-dot lg-dot--hub"></i>' + esc(s.legendHub) + '</span>' +
      '<span><i class="lg-dot"></i>' + esc(s.legendNode) + '</span>' +
      '<span><i class="lg-arc"></i>' + esc(s.legendArc) + '</span>' +
      '<span class="net-legend__note">' + esc(s.legendSize) + '</span>';
  }

  function selectCountry(code) {
    if (!code) return;
    state.country = code;
    renderNetwork();
  }

  function renderNetwork() {
    if (!D) return;
    var s = Tt();
    renderChips();
    renderMap();
    renderDetail();
    renderBars();
    renderLegend();
    renderAllList();
    var bt = $('#netBarTitle');
    if (bt) bt.textContent = s.barTitle;
    var bs = $('#netBarSub');
    if (bs) bs.textContent = s.barSub;
  }

  function initNetwork() {
    var board = $('#network');
    if (!board || !D) return;
    board.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-code]');
      if (!chip) return;
      selectCountry(chip.getAttribute('data-code'));
    });
    board.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var node = e.target.closest('.abb-node, .abb-hub');
      if (!node) return;
      e.preventDefault();
      selectCountry(node.getAttribute('data-code'));
    });
    var mq = window.matchMedia ? window.matchMedia('(max-width: 720px)') : null;
    if (mq && mq.addEventListener) {
      mq.addEventListener('change', function () { if (D) renderMap(); });
    }
  }

  /* ------------------------------------------------------------------ *
   *  산업별 미디어 풀
   * ------------------------------------------------------------------ */
  function renderSectors() {
    if (!D) return;
    var list = $('#secList');
    var detail = $('#secDetail');
    if (!list || !detail) return;
    var s = Tt();
    var lang = state.lang;

    if (!state.sector) state.sector = D.sectors[0].key;
    var max = D.sectors[0].total;
    var total = D.totals.total;

    list.innerHTML = D.sectors.map(function (sec) {
      var on = state.sector === sec.key;
      var domW = (sec.dom / max * 100).toFixed(2);
      var ovW = (sec.ov / max * 100).toFixed(2);
      var name = lang === 'en' ? sec.en : sec.ko;
      var sub = lang === 'en' ? sec.ko : sec.en;
      return '<button type="button" class="sec-row' + (on ? ' is-active' : '') + '" data-key="' + sec.key +
        '" aria-pressed="' + on + '">' +
        '<span class="sec-row__name">' + esc(name) + '<small>' + esc(sub) + '</small></span>' +
        '<span class="sec-row__track" aria-hidden="true"><i class="is-dom" style="width:' + domW + '%"></i>' +
        '<i class="is-ov" style="width:' + ovW + '%"></i></span>' +
        '<span class="sec-row__n">' + fmt(sec.total) + '</span></button>';
    }).join('');

    var leg = $('#secLegend');
    if (leg) {
      leg.innerHTML = '<span><i class="is-dom"></i>' + esc(s.secDom) + '</span><span><i class="is-ov"></i>' + esc(s.secOv) + '</span>';
    }

    var cur = null;
    D.sectors.forEach(function (x) { if (x.key === state.sector) cur = x; });
    if (!cur) cur = D.sectors[0];
    var curName = lang === 'en' ? cur.en : cur.ko;
    var curSub = lang === 'en' ? cur.ko : cur.en;

    detail.innerHTML = '<div class="nd__kicker">' + esc(s.secKicker) + '</div>' +
      '<div class="sd__name">' + esc(curName) + '<span>' + esc(curSub) + '</span></div>' +
      '<div class="sd__count"><strong>' + fmt(cur.total) + '</strong><em>' + (lang === 'en' ? 'journalists · ' : '명 · ') + esc(s.secTotal) + '</em></div>' +
      '<div class="sd__split"><div><span>' + esc(s.secDom) + '</span><b>' + fmt(cur.dom) + '</b></div>' +
      '<div><span>' + esc(s.secOv) + '</span><b>' + fmt(cur.ov) + '</b></div></div>' +
      '<div class="sd__block"><h4>' + esc(s.secOutlets) + '</h4><ul class="sd__outlets">' +
      cur.outlets.map(function (o) {
        return '<li><span>' + esc(o.o) + '</span><b>' + fmt(o.n) + '</b></li>';
      }).join('') + '</ul></div>' +
      '<div class="sd__note">' + esc(s.sectorNote) + '</div>';
  }

  function initSectors() {
    var list = $('#secList');
    if (!list || !D) return;
    list.addEventListener('click', function (e) {
      var row = e.target.closest('.sec-row');
      if (!row) return;
      var key = row.getAttribute('data-key');
      if (!key || key === state.sector) return;
      state.sector = key;
      renderSectors();
    });
  }

  /* ------------------------------------------------------------------ *
   *  문의 폼 (공용 Google Apps Script intake.js)
   * ------------------------------------------------------------------ */
  function initForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;
    var hint = document.getElementById('formHint');
    var submitBtn = document.getElementById('formSubmit');
    var hadSent = /[?&]sent=1(&|$)/.test(location.search);

    function setHint(cls, text) {
      if (!hint) return;
      hint.className = 'form__hint' + (cls ? ' ' + cls : '');
      hint.textContent = text;
    }
    if (hadSent) setHint('is-ok', Tt().formSent);

    var fields = $$('input, textarea, select', form);
    fields.forEach(function (f) {
      f.addEventListener('input', function () { f.classList.remove('is-error'); });
      f.addEventListener('change', function () { f.classList.remove('is-error'); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var s = Tt();
      var name = form.querySelector('#f-name');
      var company = form.querySelector('#f-company');
      var email = form.querySelector('#f-email');
      var type = form.querySelector('#f-type');
      var message = form.querySelector('#f-msg');
      var agree = form.querySelector('#f-agree');
      var invalid = [];

      [name, company, email, type, message].forEach(function (f) {
        if (!f.value.trim()) invalid.push(f);
      });
      if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) invalid.push(email);
      if (agree && !agree.checked) invalid.push(agree);

      if (invalid.length) {
        invalid.forEach(function (f) { f.classList.add('is-error'); });
        setHint('is-err', s.formErr);
        if (invalid[0].focus) invalid[0].focus();
        return;
      }

      if (!window.Intake) {
        setHint('is-err', s.formFail);
        return;
      }

      setHint('is-ok', s.formSending);
      if (submitBtn) submitBtn.disabled = true;

      window.Intake.sendForm('abbpr', '상담 문의', form, { '유입경로': location.pathname }).then(function (ok) {
        if (submitBtn) submitBtn.disabled = false;
        if (ok) {
          form.reset();
          setHint('is-ok', Tt().formSent);
          form.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        setHint('is-err', Tt().formFail);
      });
    });
  }

  /* ------------------------------------------------------------------ *
   *  시작
   * ------------------------------------------------------------------ */
  function boot() {
    paintFlags();
    applyLang(state.lang);
    initTabs();
    initNetwork();
    initSectors();
    initForm();
    initReveal();
    initCounters();
    var copy = document.querySelector('.footer__copy');
    if (copy) copy.textContent = '© ' + new Date().getFullYear() + ' ABB Inc. All rights reserved.';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
