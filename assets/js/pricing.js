/* ==========================================================================
   ABB PR 가격표 · 패키지 신청폼 (로컬 시안 · 2026-12-26)
   - 금액·문구는 전부 window.PRICING (assets/js/pricing-config.js) 한 곳에서 읽어
     단건/연간 카드 · 옵션 · 신청폼 선택지 · 예상 금액을 다시 그린다.
   - 신청폼 전송은 공용 intake.js(Intake.sendForm) → homepage-intake (site: abbpr,
     form: 패키지 신청). 체크박스 옵션은 Intake 가 수집하지 않으므로 extra 로 붙인다.
   ========================================================================== */
(function () {
  'use strict';

  var P = window.PRICING;
  if (!P) return;

  var docEl = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var state = {
    tab: P.defaultTab === 'annual' ? 'annual' : 'single',
    pkg: '',
    prepay: false,
    opts: {}
  };
  P.options.forEach(function (o) { state.opts[o.id] = { on: false, count: 1 }; });

  var submitting = false;
  var lastLang = '';

  var TXT = {
    ko: {
      sending: '신청서를 보내는 중입니다…',
      sent: '신청서가 접수되었습니다. 영업일 기준으로 담당자가 회신드립니다.',
      err: '필수 항목을 확인해 주세요.',
      fail: '전송에 실패했습니다. 잠시 후 다시 시도해 주세요.',
      nointake: '전송 모듈을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'
    },
    en: {
      sending: 'Sending your application…',
      sent: 'Your application has been received. Our team will reply within one business day.',
      err: 'Please check the required fields.',
      fail: 'Sending failed. Please try again in a moment.',
      nointake: 'The sending module did not load. Please try again in a moment.'
    }
  };

  /* ---------------- helpers ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function cur() { return docEl.getAttribute('lang') === 'en' ? 'en' : 'ko'; }
  function L(o) { return o ? (o[cur()] != null ? o[cur()] : o.ko) : ''; }
  function U() { return P.ui[cur()]; }
  function num(n) { return Number(n).toLocaleString('en-US'); }
  function price(n) { return cur() === 'en' ? '₩' + num(n) : num(n) + '원'; }
  function monthlyPrice(n) { return cur() === 'en' ? price(n) + ' ' + U().perMonth : U().perMonth + ' ' + price(n); }
  function usd(n) { return (cur() === 'en' ? 'approx. $' : '약 $') + num(n); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  /* 기능 문구의 **굵게** 표시 — 먼저 HTML 이스케이프한 뒤 **…** 토큰만 <strong>으로 바꾼다 (임의 태그·XSS 불가) */
  function rich(s) {
    return esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }
  function checkIcon() {
    return '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="8.2" stroke="currentColor" stroke-width="1.5"/><path d="m6.4 10.2 2.4 2.4 4.8-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  function optNo(o) { return esc(o.no || ''); }

  /* ---------------- 카드 ---------------- */
  function featuresHtml(list) {
    return '<ul class="pr-card__list">' + list.map(function (f) {
      return '<li>' + checkIcon() + '<span>' + rich(L(f)) + '</span></li>';
    }).join('') + '</ul>';
  }

  function cardTop(p) {
    return '<div class="pr-card__top">' +
        '<span class="pr-card__no">' + esc(p.no) + '</span>' +
        '<span class="pr-card__cat">' + esc(L(p.cat)) + '</span>' +
        (p.badge ? '<span class="pr-card__badge">' + esc(L(p.badge)) + '</span>' : '') +
      '</div>';
  }

  function ctaHtml(kind, id, featured) {
    return '<button type="button" class="btn ' + (featured ? 'btn--primary' : 'btn--ghost') +
      ' btn--block pr-card__cta" data-pkg="' + kind + ':' + id + '">' + esc(U().cta) + '</button>';
  }

  function singleCard(p) {
    return '<article class="pr-card' + (p.featured ? ' is-featured' : '') + '">' +
      cardTop(p) +
      '<h3 class="pr-card__name">' + esc(L(p.name)) + '</h3>' +
      '<p class="pr-card__desc">' + esc(L(p.desc)) + '</p>' +
      '<p class="pr-card__price"><b>' + esc(price(p.price)) + '</b></p>' +
      '<p class="pr-card__usd">' + esc(usd(p.usd)) + ' <span>· ' + esc(U().vat) + '</span></p>' +
      featuresHtml(p.features) +
      ctaHtml('single', p.id, p.featured) +
      '</article>';
  }

  function annualCard(p) {
    var per = '<span class="pr-card__per">' + esc(U().perMonth) + '</span>';
    var amt = '<b>' + esc(price(p.monthly)) + '</b>';
    var priceHtml = cur() === 'en' ? amt + per : per + amt;
    return '<article class="pr-card pr-card--annual' + (p.featured ? ' is-featured' : '') + '">' +
      cardTop(p) +
      '<h3 class="pr-card__name">' + esc(L(p.name)) + '</h3>' +
      '<p class="pr-card__term">' + esc(L(p.term)) + '</p>' +
      '<p class="pr-card__desc">' + esc(L(p.desc)) + '</p>' +
      '<p class="pr-card__price">' + priceHtml + '</p>' +
      '<p class="pr-card__usd">' + esc(usd(p.usdMonthly)) + ' ' + esc(U().perMonth) + ' · ' + esc(U().vat) + '</p>' +
      '<p class="pr-card__year">' +
        '<span>' + esc(U().perYear) + ' <b>' + esc(price(p.yearly)) + '</b></span>' +
        '<em class="pr-card__off">' + esc(U().annualOff) + ' ' + esc(p.discountPct) + '%↓</em>' +
      '</p>' +
      featuresHtml(p.features) +
      ctaHtml('annual', p.id, p.featured) +
      '</article>';
  }

  function prepayHtml() {
    var t = cur() === 'en'
      ? { kicker: 'Annual prepay', title: 'Pay the year in one payment — extra 10% off',
          desc: 'Take another 10% off the annual total when you pay in a single payment. VAT excluded.' }
      : { kicker: 'Annual prepay', title: '연간 일시불 선납 — 10% 추가 할인',
          desc: '연간 총액을 한 번에 결제하면 10%를 더 차감합니다. VAT 별도.' };
    var items = P.annual.map(function (p) {
      return '<li>' +
        '<span>' + esc(L(p.name)) + '</span>' +
        '<s>' + esc(price(p.yearly)) + '</s>' +
        '<b>' + esc(price(p.prepayPrice)) + '</b>' +
        '<em>' + esc(usd(p.usdPrepay)) + '</em>' +
        '</li>';
    }).join('');
    return '<div class="pr-prepay__head">' +
        '<span class="pr-prepay__kicker">' + esc(t.kicker) + '</span>' +
        '<h3>' + esc(t.title) + '</h3>' +
        '<p>' + esc(t.desc) + '</p>' +
      '</div>' +
      '<ul class="pr-prepay__list">' + items + '</ul>';
  }

  /* ---------------- 옵션 ---------------- */
  function optionsHtml() {
    return P.options.map(function (o) {
      return '<li class="pr-option">' +
        '<span class="pr-option__no">' + optNo(o) + '</span>' +
        '<span class="pr-option__body"><b>' + esc(L(o.name)) + '</b>' +
          '<span>' + esc(L(o.desc)) + '</span></span>' +
        '<span class="pr-option__price"><b>+' + esc(price(o.price)) + '</b>' +
          (L(o.unit) ? '<em>' + esc(L(o.unit)) + '</em>' : '') + '</span>' +
        '</li>';
    }).join('');
  }

  function optRowsHtml() {
    return P.options.map(function (o) {
      var st = state.opts[o.id];
      var id = 'ap-opt-' + o.id;
      var row = '<div class="pr-opt">' +
        '<input type="checkbox" id="' + id + '" class="pr-opt__check" data-opt="' + esc(o.id) + '"' + (st.on ? ' checked' : '') + '>' +
        '<label for="' + id + '" class="pr-opt__body">' +
          '<b>' + esc(L(o.name)) + '</b>' +
          '<i>+' + esc(price(o.price)) + (L(o.unit) ? ' ' + esc(L(o.unit)) : '') + '</i>' +
        '</label>';
      if (o.hasCount) {
        row += '<span class="pr-opt__num">' +
          '<input type="number" id="ap-count-' + esc(o.id) + '" name="' + esc(o.id) + '_count" data-count="' + esc(o.id) + '"' +
          ' min="1" max="10" step="1" value="' + st.count + '" inputmode="numeric" aria-label="' + esc(L(o.countLabel)) + '"' +
          (st.on ? '' : ' disabled') + '>' +
          '<em>' + esc(U().countUnit) + '</em></span>';
      }
      row += '</div>';
      return row;
    }).join('');
  }

  /* ---------------- 신청폼 선택지 ---------------- */
  function selectHtml() {
    var u = U();
    var html = '<option value="">' + esc(u.choosePkg) + '</option>';
    html += '<optgroup label="' + esc(u.groupSingle) + '">';
    P.single.forEach(function (p) {
      html += '<option value="single:' + p.id + '">' + esc(L(p.name)) + ' · ' + esc(price(p.price)) + '</option>';
    });
    html += '</optgroup><optgroup label="' + esc(u.groupAnnual) + '">';
    P.annual.forEach(function (p) {
      html += '<option value="annual:' + p.id + '">' + esc(L(p.name)) + ' (' + esc(L(p.term)) + ') · ' +
        esc(monthlyPrice(p.monthly)) + ' · ' + esc(U().perYear) + ' ' + esc(price(p.yearly)) + '</option>';
    });
    html += '</optgroup><option value="custom">' + esc(u.custom) + '</option>';
    return html;
  }

  /* ---------------- 예상 금액 ---------------- */
  function findPkg(val) {
    if (!val) return null;
    var parts = String(val).split(':');
    var kind = parts[0], id = parts[1];
    var list = kind === 'annual' ? P.annual : (kind === 'single' ? P.single : []);
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return { kind: kind, p: list[i] };
    }
    return null;
  }

  function roundUsd(n) { return Math.round((n / P.usdRate) / 10) * 10; }

  function calcOptions() {
    var total = 0, texts = [];
    P.options.forEach(function (o) {
      var st = state.opts[o.id];
      if (!st || !st.on) return;
      var cnt = o.hasCount ? Math.max(1, Math.min(10, st.count || 1)) : 1;
      var amt = o.price * cnt;
      total += amt;
      texts.push(L(o.name) + (o.hasCount && cnt > 1 ? ' × ' + cnt : '') + ' (+' + price(amt) + ')');
    });
    return { total: total, texts: texts };
  }

  /* 선택값 요약 — 화면 예상 금액과 접수 시트 extras 가 같은 계산을 쓴다 */
  function summary() {
    var u = U();
    var found = findPkg(state.pkg);
    var opt = calcOptions();
    var r = { found: found, opt: opt, pkgText: '—', total: 0, totalUsd: 0, hasTotal: false, stateText: '', kindText: '', pkgLabel: '' };

    if (state.pkg === 'custom') {
      r.pkgText = u.custom;
      r.kindText = '맞춤 견적';
      r.pkgLabel = '맞춤 견적 (담당자 상담)';
      return r;
    }
    if (!found) return r;

    var p = found.p;
    if (found.kind === 'single') {
      r.pkgText = L(p.name) + ' · ' + price(p.price);
      r.total = p.price + opt.total;
      r.totalUsd = p.usd + roundUsd(opt.total);
      r.hasTotal = true;
      r.kindText = '단건';
      r.pkgLabel = '단건 · ' + p.name.ko + ' (' + p.id + ')';
    } else {
      var base = state.prepay ? p.prepayPrice : p.yearly;
      var baseUsd = state.prepay ? p.usdPrepay : p.usdYearly;
      r.pkgText = L(p.name) + ' (' + L(p.term) + ') · ' + monthlyPrice(p.monthly) +
        ' · ' + u.perYear + ' ' + price(p.yearly);
      r.total = base + opt.total;
      r.totalUsd = baseUsd + roundUsd(opt.total);
      r.hasTotal = true;
      r.stateText = state.prepay ? u.estPrepayOn : u.estPrepayOff;
      r.kindText = state.prepay ? '연간 · 일시불 선납 (10% 할인)' : '연간 · 월간 정기결제';
      r.pkgLabel = '연간 · ' + p.name.ko + ' (' + p.id + ')';
    }
    return r;
  }

  function syncPrepayRow() {
    var found = findPkg(state.pkg);
    var isAnnual = !!(found && found.kind === 'annual');
    var row = $('#prepayRow');
    var box = $('#ap-prepay');
    if (!isAnnual) {
      state.prepay = false;
      if (box) box.checked = false;
    }
    if (row) row.hidden = !isAnnual;
  }

  function updateEstimate() {
    var u = U();
    syncPrepayRow();
    var s = summary();
    var elPkg = $('#estPackage');
    var elOpt = $('#estOptions');
    var elTot = $('#estTotal');
    var elUsd = $('#estUsd');
    var elState = $('#estState');
    var elSel = $('#ap-package');

    if (elSel && elSel.value !== state.pkg) elSel.value = state.pkg;

    if (elPkg) elPkg.textContent = s.pkgText;
    if (elOpt) elOpt.textContent = s.opt.texts.length ? s.opt.texts.join(' · ') : u.optNone;
    if (elTot) elTot.textContent = s.hasTotal ? price(s.total) : (state.pkg === 'custom' ? u.estCustom : '—');
    if (elUsd) elUsd.textContent = s.hasTotal ? '(' + usd(s.totalUsd) + ')' : '';
    if (elState) elState.textContent = s.stateText || '';
  }

  /* ---------------- 탭 ---------------- */
  function setTab(tab) {
    state.tab = tab === 'annual' ? 'annual' : 'single';
    $$('.pr-tab').forEach(function (b) {
      var on = b.getAttribute('data-plan') === state.tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.setAttribute('tabindex', on ? '0' : '-1');
    });
    var ps = $('#prPanelSingle'), pa = $('#prPanelAnnual');
    if (ps) ps.hidden = state.tab !== 'single';
    if (pa) pa.hidden = state.tab !== 'annual';
  }

  /* ---------------- 렌더 ---------------- */
  function renderAll() {
    lastLang = cur();

    var gs = $('#prGridSingle'), ga = $('#prGridAnnual'), pr = $('#prPrepay'), op = $('#prOptions');
    if (gs) gs.innerHTML = P.single.map(singleCard).join('');
    if (ga) ga.innerHTML = P.annual.map(annualCard).join('');
    if (pr) pr.innerHTML = prepayHtml();
    if (op) op.innerHTML = optionsHtml();

    var sel = $('#ap-package');
    if (sel) {
      sel.innerHTML = selectHtml();
      sel.value = state.pkg;
      if (sel.value !== state.pkg) state.pkg = sel.value || '';
    }

    var rows = $('#prOptRows');
    if (rows) rows.innerHTML = optRowsHtml();

    setTab(state.tab);
    updateEstimate();
  }

  /* ---------------- 신청폼 extras (접수 시트 추가 열) ---------------- */
  function buildExtras() {
    var s = summary();
    var out = {};
    out['선택 패키지'] = s.pkgLabel || ('미선택 (' + state.pkg + ')');
    out['패키지 코드'] = state.pkg || '';
    out['추가 옵션'] = s.opt.texts.length ? s.opt.texts.join(' / ') : '없음';
    out['결제 방식'] = s.kindText || '미선택';
    if (s.hasTotal) {
      out['예상 금액'] = price(s.total) + ' (' + U().vat + ', ' + usd(s.totalUsd) + ')';
    } else if (state.pkg === 'custom') {
      out['예상 금액'] = '담당자 확인 후 안내';
    }
    out['가격표 버전'] = P.version;
    out['유입경로'] = location.pathname + location.search;
    return out;
  }

  /* ---------------- 신청폼 ---------------- */
  function initForm() {
    var form = $('#applyForm');
    if (!form) return;
    var hint = $('#applyHint');
    var btn = $('#applySubmit');

    function setHint(cls, text) {
      if (!hint) return;
      hint.className = 'form__hint' + (cls ? ' ' + cls : '');
      hint.textContent = text;
    }

    $$('input, textarea, select', form).forEach(function (f) {
      f.addEventListener('input', function () { f.classList.remove('is-error'); });
      f.addEventListener('change', function () { f.classList.remove('is-error'); });
    });

    form.addEventListener('change', function (e) {
      var t = e.target;
      if (!t) return;
      if (t.id === 'ap-package') {
        state.pkg = t.value || '';
        updateEstimate();
        return;
      }
      if (t.id === 'ap-prepay') {
        state.prepay = !!t.checked;
        updateEstimate();
        return;
      }
      var oid = t.getAttribute && t.getAttribute('data-opt');
      if (oid && state.opts[oid]) {
        state.opts[oid].on = !!t.checked;
        var cnt = $('[data-count="' + oid + '"]', form);
        if (cnt) cnt.disabled = !t.checked;
        updateEstimate();
      }
    });

    form.addEventListener('input', function (e) {
      var t = e.target;
      var oid = t && t.getAttribute && t.getAttribute('data-count');
      if (!oid || !state.opts[oid]) return;
      var v = parseInt(t.value, 10);
      if (!isNaN(v)) {
        state.opts[oid].count = Math.max(1, Math.min(10, v));
        updateEstimate();
      }
    });

    form.addEventListener('change', function (e) {
      var t = e.target;
      var oid = t && t.getAttribute && t.getAttribute('data-count');
      if (!oid || !state.opts[oid]) return;
      var v = parseInt(t.value, 10);
      if (isNaN(v) || v < 1) v = 1;
      if (v > 10) v = 10;
      t.value = v;
      state.opts[oid].count = v;
      updateEstimate();
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (submitting) return;
      var t = TXT[cur()];
      var name = $('#ap-name', form);
      var company = $('#ap-company', form);
      var email = $('#ap-email', form);
      var pkg = $('#ap-package', form);
      var agree = $('#ap-agree', form);
      var invalid = [];

      [name, company, email, pkg].forEach(function (f) {
        if (f && !String(f.value || '').trim()) invalid.push(f);
      });
      if (email && email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) invalid.push(email);
      if (agree && !agree.checked) invalid.push(agree);

      if (invalid.length) {
        invalid.forEach(function (f) { f.classList.add('is-error'); });
        setHint('is-err', t.err);
        if (invalid[0].focus) invalid[0].focus();
        return;
      }

      if (!window.Intake) {
        setHint('is-err', t.nointake);
        return;
      }

      submitting = true;
      btn.disabled = true;
      setHint('is-ok', t.sending);

      window.Intake.sendForm('abbpr', '패키지 신청', form, buildExtras()).then(function (ok) {
        submitting = false;
        btn.disabled = false;
        if (!ok) {
          setHint('is-err', t.fail);
          return;
        }
        form.reset();
        state.pkg = '';
        state.prepay = false;
        P.options.forEach(function (o) { state.opts[o.id] = { on: false, count: 1 }; });
        renderAll();
        setHint('is-ok', t.sent);
        form.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      });
    });
  }

  /* ---------------- 시작 ---------------- */
  function boot() {
    renderAll();
    setTab(state.tab);

    $$('.pr-tab').forEach(function (btn) {
      btn.addEventListener('click', function () { setTab(btn.getAttribute('data-plan')); });
      btn.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' && e.key !== 'Home' && e.key !== 'End') return;
        e.preventDefault();
        var tabs = $$('.pr-tab');
        var i = tabs.indexOf(btn);
        var next = e.key === 'ArrowRight' ? (i + 1) % tabs.length
          : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length
          : e.key === 'Home' ? 0 : tabs.length - 1;
        setTab(tabs[next].getAttribute('data-plan'));
        tabs[next].focus();
      });
    });

    // 카드 CTA → 신청폼 패키지 선택 + 이동
    document.addEventListener('click', function (e) {
      var el = e.target && e.target.closest ? e.target.closest('[data-pkg]') : null;
      if (!el) return;
      state.pkg = el.getAttribute('data-pkg') || '';
      var sel = $('#ap-package');
      if (sel) sel.value = state.pkg;
      updateEstimate();
      var est = $('#prEst');
      if (est) {
        est.classList.remove('is-flash');
        void est.offsetWidth;
        est.classList.add('is-flash');
      }
      var apply = $('#apply');
      if (apply) apply.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (sel) sel.focus({ preventScroll: true });
    });

    initForm();

    // KO/EN 전환(home.js applyLang) 감지 → 가격표 문구 다시 렌더
    lastLang = cur();
    if (window.MutationObserver) {
      new MutationObserver(function () {
        var now = cur();
        if (now === lastLang) return;
        renderAll();
      }).observe(docEl, { attributes: true, attributeFilter: ['lang'] });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
