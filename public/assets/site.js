(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- mobile menu ---------- */
  var btn = document.querySelector('.burger'), menu = document.getElementById('menu');
  if (btn && menu) {
    var set = function (open) { menu.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة'); };
    btn.addEventListener('click', function () { set(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) { set(false); btn.focus(); } });
    document.addEventListener('click', function (e) { if (menu.classList.contains('open') && !e.target.closest('.nav')) set(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 960) set(false); });
  }

  /* ---------- sticky nav state + scroll progress ---------- */
  var nav = document.querySelector('header.nav');
  var bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  var ticking = false;
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle('scrolled', y > 12);
    var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    bar.style.transform = 'scaleX(' + Math.min(1, y / max).toFixed(4) + ')';
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- reveal on scroll ---------- */
  var SEL = [
    '.head', '.pillar', '.step', '.card', '.tier', '.scard', '.trait', '.chan',
    '.why li', '.cmp > div', '.cmp2 > div', '.tone > div', '.split > div',
    '.contact .wrap > div', '.contact .wrap > form', 'form.cform',
    '.ctaband .wrap > div', '.ctaband .btn', '.ghead', '.bigq', '.phero .wrap > div', '.channels'
  ].join(',');

  var targets = [].slice.call(document.querySelectorAll(SEL)).filter(function (el) {
    return !el.closest('.hero3d') && !el.closest('.journey');
  });

  if (reduce) {
    targets.forEach(function (el) { el.classList.add('rv-in'); });
  } else {
    // stagger siblings so groups cascade in
    targets.forEach(function (el) {
      el.setAttribute('data-rv', '');
      var sibs = [].slice.call(el.parentElement.children).filter(function (n) { return n.hasAttribute('data-rv'); });
      var i = sibs.indexOf(el);
      if (i > 0) el.style.transitionDelay = Math.min(220, i * 70) + 'ms';
    });

    var check = function () {
      var vh = window.innerHeight || 800;
      for (var i = targets.length - 1; i >= 0; i--) {
        var el = targets[i];
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) {
          el.classList.add('rv-in');
          targets.splice(i, 1);
        }
      }
    };
    var queued = false;
    var onRevealScroll = function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; check(); });
    };
    window.addEventListener('scroll', onRevealScroll, { passive: true });
    window.addEventListener('resize', onRevealScroll);
    window.addEventListener('load', check);
    check();
    setTimeout(check, 400);
  }

  /* ---------- service marquee under the hero ---------- */
  var hero = document.querySelector('.hero3d');
  if (hero && !document.querySelector('.marquee')) {
    var words = ['برمجيات مخصصة', 'أنظمة ERP', 'أنظمة كاشير POS', 'متاجر إلكترونية', 'سلة و Shopify', 'WordPress',
      'تسويق رقمي', 'ميديا باينج', 'إدارة سوشيال ميديا', 'SEO', 'هوية بصرية', 'محتوى وإنتاج فيديو'];
    var mq = document.createElement('div');
    mq.className = 'marquee';
    mq.setAttribute('aria-hidden', 'true');
    var track = document.createElement('div');
    track.className = 'marquee-track';
    for (var pass = 0; pass < 2; pass++) {
      words.forEach(function (w) {
        var s = document.createElement('span');
        s.textContent = w;
        track.appendChild(s);
      });
    }
    mq.appendChild(track);
    hero.parentNode.insertBefore(mq, hero.nextSibling);
  }

  /* ---------- gentle parallax on inner-page art ---------- */
  var art = document.querySelector('.phero .art svg');
  if (art && !reduce) {
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y < 900) art.style.transform = 'translateY(' + (y * 0.07).toFixed(1) + 'px)';
    }, { passive: true });
  }

  /* ---------- form validation ---------- */
  var AR = { '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9' };
  function digits(s) { return s.replace(/[٠-٩]/g, function (c) { return AR[c]; }); }
  var rules = {
    name: function (v) { v = v.trim(); if (!v) return 'الاسم مطلوب. اكتب اسمك.'; if (v.length < 2) return 'الاسم قصير. اكتب حرفين على الأقل.'; return ''; },
    phone: function (v) { v = digits(v).replace(/[\s\-().]/g, ''); if (!v) return 'رقم الموبايل مطلوب.'; if (!/^(\+|00)?\d{8,15}$/.test(v)) return 'الرقم مش مظبوط. اكتب أرقام بس، مثال: +20 000 000 0000.'; return ''; },
    email: function (v) { v = v.trim(); if (!v) return ''; if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'الإيميل مش مظبوط. مثال: name@example.com.'; return ''; },
    service: function (v) { return v ? '' : 'اختار الخدمة اللي محتاجها.'; },
    message: function (v) { v = v.trim(); if (!v) return 'حكيلنا عن مشروعك بجملتين على الأقل.'; if (v.length < 10) return 'الرسالة قصيرة. اكتب 10 حروف على الأقل.'; return ''; }
  };
  function check(el) {
    var msg = rules[el.dataset.rule](el.value), err = document.getElementById(el.id + '-err');
    if (err) err.textContent = msg;
    if (msg) { el.setAttribute('aria-invalid', 'true'); } else { el.removeAttribute('aria-invalid'); }
    return !msg;
  }
  document.querySelectorAll('form.cform').forEach(function (form) {
    var fields = [].slice.call(form.querySelectorAll('[data-rule]')), status = form.querySelector('.status');
    fields.forEach(function (el) {
      el.addEventListener('blur', function () { if (el.value || el.hasAttribute('aria-invalid')) check(el); });
      el.addEventListener('input', function () { if (el.hasAttribute('aria-invalid')) check(el); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.className = 'status'; status.textContent = '';
      var bad = fields.filter(function (el) { return !check(el); });
      if (bad.length) {
        status.className = 'status bad';
        status.textContent = 'في ' + (bad.length === 1 ? 'حقل واحد' : bad.length === 2 ? 'حقلين' : bad.length + ' حقول') + ' محتاج تعديل. راجع الحقول المعلّمة وحاول تاني.';
        bad[0].focus(); return;
      }
      var v = function (n) { return form.elements[n].value.trim(); };
      var body = 'الاسم: ' + v('name') + '\nالموبايل: ' + digits(v('phone')) + (v('email') ? '\nالإيميل: ' + v('email') : '') + '\nالخدمة: ' + form.elements.service.value + '\n\n' + v('message');
      window.location.href = 'mailto:' + form.dataset.email + '?subject=' + encodeURIComponent('طلب جديد من موقع Blocksora') + '&body=' + encodeURIComponent(body);
      status.className = 'status ok';
      status.textContent = 'تمام. فتحنالك رسالة إيميل جاهزة، اضغط إرسال. ولو ما اتفتحتش كلمنا على واتساب.';
    });
  });
})();
