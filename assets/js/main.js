/* =========================================================
   주식회사 ABB — main.js
   ========================================================= */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header state ---------- */
  var header = document.getElementById('siteHeader');
  var lastY = -1;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (y === lastY) return;
    lastY = y;
    if (header) header.classList.toggle('is-scrolled', y > 16);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile nav ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  function setNav(open) {
    if (!nav || !burger) return;
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    document.body.classList.toggle('nav-open', open);
  }

  if (burger) {
    burger.addEventListener('click', function () {
      setNav(!nav.classList.contains('is-open'));
    });
  }
  if (nav) {
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav && nav.classList.contains('is-open')) setNav(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1024 && nav && nav.classList.contains('is-open')) setNav(false);
  });

  /* ---------- Reveal on scroll ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = parseInt(el.dataset.delay || '0', 10);
          window.setTimeout(function () { el.classList.add('is-in'); }, delay);
          io.unobserve(el);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealItems.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Number counters ---------- */
  var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));

  function formatNumber(n) {
    return n.toLocaleString('ko-KR');
  }

  function runCounter(el) {
    var target = parseInt(el.dataset.count, 10) || 0;
    if (reduceMotion) {
      el.textContent = formatNumber(target);
      return;
    }
    var duration = 1400;
    var start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatNumber(Math.round(target * eased));
      if (p < 1) window.requestAnimationFrame(tick);
      else el.textContent = formatNumber(target);
    }
    window.requestAnimationFrame(tick);
  }

  if (counters.length) {
    if (!('IntersectionObserver' in window)) {
      counters.forEach(runCounter);
    } else {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            cio.unobserve(entry.target);
          }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { cio.observe(el); });
    }
  }

  /* ---------- Work filters ---------- */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var workItems = Array.prototype.slice.call(document.querySelectorAll('#workGrid .work'));
  var emptyMsg = document.getElementById('workEmpty');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.dataset.filter;
      filterButtons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      var shown = 0;
      workItems.forEach(function (item) {
        var match = key === 'all' || item.dataset.cat === key;
        item.classList.toggle('is-hidden', !match);
        if (match) {
          shown++;
          item.classList.add('is-in');
        }
      });
      if (emptyMsg) emptyMsg.hidden = shown !== 0;
    });
    btn.setAttribute('aria-pressed', btn.classList.contains('is-active') ? 'true' : 'false');
  });

  /* ---------- Contact form ---------- */
  var form = document.getElementById('contactForm');
  if (form) {
    var hint = document.getElementById('formHint');
    // 접수는 모든 홈페이지 공용 Google Apps Script 웹앱(assets/js/intake.js)으로 보낸다
    var notConnected = false;

    if (hint && /[?&]sent=1(&|$)/.test(location.search)) {
      hint.className = 'form__hint is-ok';
      hint.textContent = '상담 신청이 접수되었습니다. 남겨 주신 연락처로 영업일 기준 회신드립니다.';
    }

    function clearError(field) {
      field.classList.remove('is-error');
    }

    Array.prototype.slice.call(form.querySelectorAll('input, textarea, select')).forEach(function (field) {
      field.addEventListener('input', function () { clearError(field); });
      field.addEventListener('change', function () { clearError(field); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var invalid = [];
      var name = form.querySelector('#f-name');
      var company = form.querySelector('#f-company');
      var email = form.querySelector('#f-email');
      var type = form.querySelector('#f-type');
      var message = form.querySelector('#f-msg');
      var agree = form.querySelector('#f-agree');

      [name, company, email, type, message].forEach(function (f) {
        if (!f.value.trim()) { invalid.push(f); }
      });
      if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        invalid.push(email);
      }
      if (agree && !agree.checked) invalid.push(agree);

      if (invalid.length) {
        invalid.forEach(function (f) { f.classList.add('is-error'); });
        if (hint) {
          hint.className = 'form__hint is-err';
          hint.textContent = '필수 항목을 확인해 주세요. 개인정보 수집·이용 동의도 함께 확인해 주세요.';
        }
        var first = invalid[0];
        if (first && first.focus) first.focus({ preventScroll: false });
        return;
      }

      if (notConnected) {
        if (hint) {
          hint.className = 'form__hint';
          hint.textContent = '폼 전송 연동 준비 중입니다. 급하시면 ecoceo32@gmail.com 으로 같은 내용을 보내 주세요.';
        }
        return;
      }

      // Connected endpoint: send with fetch and stay on the page
      if (hint) {
        hint.className = 'form__hint is-ok';
        hint.textContent = '전송 중입니다…';
      }
      var submitBtn = document.getElementById('formSubmit');
      if (submitBtn) { submitBtn.disabled = true; }

      Intake.sendForm('abbpr', '상담 문의', form, { '유입경로': location.pathname }).then(function (ok) {
        if (ok) {
          form.reset();
          if (hint) {
            hint.className = 'form__hint is-ok';
            hint.textContent = '상담 신청이 접수되었습니다. 남겨 주신 연락처로 영업일 기준 회신드립니다.';
          }
          if (submitBtn) {
            submitBtn.disabled = false;
            var lbl = submitBtn.querySelector('span');
            if (lbl) lbl.textContent = '상담 신청 보내기';
          }
          form.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        if (submitBtn) { submitBtn.disabled = false; }
        if (hint) {
          hint.className = 'form__hint is-err';
          hint.textContent = '전송이 확인되지 않았습니다. 잠시 후 다시 시도하시거나 ecoceo32@gmail.com 으로 보내 주세요.';
        }
      });
    });
  }

  /* ---------- Current year ---------- */
  var copy = document.querySelector('.footer__copy');
  if (copy) {
    var y = new Date().getFullYear();
    copy.innerHTML = '&copy; ' + y + ' ABB Inc. All rights reserved.';
  }
})();
