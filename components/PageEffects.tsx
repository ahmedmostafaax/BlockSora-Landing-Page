'use client';

import { useEffect } from 'react';

/* Per-page half of assets/site.js: reveal-on-scroll, the service marquee under
   the hero, the inner-page art parallax and the contact form validation. */
export default function PageEffects() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups: Array<() => void> = [];
    const on = (target: any, type: string, fn: any, opts?: any) => {
      target.addEventListener(type, fn, opts);
      cleanups.push(() => target.removeEventListener(type, fn, opts));
    };

    /* ---------- reveal on scroll ---------- */
    const SEL = [
      '.head', '.pillar', '.step', '.card', '.tier', '.scard', '.trait', '.chan',
      '.why li', '.cmp > div', '.cmp2 > div', '.tone > div', '.split > div',
      '.contact .wrap > div', '.contact .wrap > form', 'form.cform',
      '.ctaband .wrap > div', '.ctaband .btn', '.ghead', '.bigq', '.phero .wrap > div', '.channels',
    ].join(',');

    const targets: HTMLElement[] = [].slice.call(document.querySelectorAll(SEL)).filter((el: HTMLElement) => {
      return !el.closest('.hero3d') && !el.closest('.journey');
    });

    if (reduce) {
      targets.forEach((el) => el.classList.add('rv-in'));
    } else {
      targets.forEach((el) => {
        el.setAttribute('data-rv', '');
        const sibs: HTMLElement[] = [].slice.call(el.parentElement!.children).filter((n: HTMLElement) => n.hasAttribute('data-rv'));
        const i = sibs.indexOf(el);
        if (i > 0) el.style.transitionDelay = Math.min(220, i * 70) + 'ms';
      });

      const check = () => {
        const vh = window.innerHeight || 800;
        for (let i = targets.length - 1; i >= 0; i--) {
          const el = targets[i];
          const r = el.getBoundingClientRect();
          if (r.top < vh * 0.92 && r.bottom > 0) {
            el.classList.add('rv-in');
            targets.splice(i, 1);
          }
        }
      };
      let queued = false;
      const onRevealScroll = () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => { queued = false; check(); });
      };
      on(window, 'scroll', onRevealScroll, { passive: true });
      on(window, 'resize', onRevealScroll);
      on(window, 'load', check);
      check();
      const t = setTimeout(check, 400);
      cleanups.push(() => clearTimeout(t));
    }

    /* ---------- service marquee under the hero ---------- */
    const hero = document.querySelector('.hero3d');
    if (hero && !document.querySelector('.marquee')) {
      const words = ['برمجيات مخصصة', 'أنظمة ERP', 'أنظمة كاشير POS', 'متاجر إلكترونية', 'سلة و Shopify', 'WordPress',
        'تسويق رقمي', 'ميديا باينج', 'إدارة سوشيال ميديا', 'SEO', 'هوية بصرية', 'محتوى وإنتاج فيديو'];
      const mq = document.createElement('div');
      mq.className = 'marquee';
      mq.setAttribute('aria-hidden', 'true');
      const track = document.createElement('div');
      track.className = 'marquee-track';
      for (let pass = 0; pass < 2; pass++) {
        words.forEach((w) => {
          const s = document.createElement('span');
          s.textContent = w;
          track.appendChild(s);
        });
      }
      mq.appendChild(track);
      hero.parentNode!.insertBefore(mq, hero.nextSibling);
      cleanups.push(() => mq.remove());
    }

    /* ---------- gentle parallax on inner-page art ---------- */
    const art = document.querySelector('.phero .art svg') as HTMLElement | null;
    if (art && !reduce) {
      on(window, 'scroll', () => {
        const y = window.scrollY;
        if (y < 900) art.style.transform = 'translateY(' + (y * 0.07).toFixed(1) + 'px)';
      }, { passive: true });
    }

    /* ---------- form validation ---------- */
    const AR: Record<string, string> = { '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9' };
    const digits = (s: string) => s.replace(/[٠-٩]/g, (c) => AR[c]);
    const rules: Record<string, (v: string) => string> = {
      name: (v) => { v = v.trim(); if (!v) return 'الاسم مطلوب. اكتب اسمك.'; if (v.length < 2) return 'الاسم قصير. اكتب حرفين على الأقل.'; return ''; },
      phone: (v) => { v = digits(v).replace(/[\s\-().]/g, ''); if (!v) return 'رقم الموبايل مطلوب.'; if (!/^(\+|00)?\d{8,15}$/.test(v)) return 'الرقم مش مظبوط. اكتب أرقام بس، مثال: +20 000 000 0000.'; return ''; },
      email: (v) => { v = v.trim(); if (!v) return ''; if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'الإيميل مش مظبوط. مثال: name@example.com.'; return ''; },
      service: (v) => (v ? '' : 'اختار الخدمة اللي محتاجها.'),
      message: (v) => { v = v.trim(); if (!v) return 'حكيلنا عن مشروعك بجملتين على الأقل.'; if (v.length < 10) return 'الرسالة قصيرة. اكتب 10 حروف على الأقل.'; return ''; },
    };

    const checkField = (el: any) => {
      const msg = rules[el.dataset.rule](el.value);
      const err = document.getElementById(el.id + '-err');
      if (err) err.textContent = msg;
      if (msg) { el.setAttribute('aria-invalid', 'true'); } else { el.removeAttribute('aria-invalid'); }
      return !msg;
    };

    document.querySelectorAll('form.cform').forEach((form: any) => {
      const fields: any[] = [].slice.call(form.querySelectorAll('[data-rule]'));
      const status = form.querySelector('.status');
      fields.forEach((el) => {
        on(el, 'blur', () => { if (el.value || el.hasAttribute('aria-invalid')) checkField(el); });
        on(el, 'input', () => { if (el.hasAttribute('aria-invalid')) checkField(el); });
      });
      on(form, 'submit', (e: any) => {
        e.preventDefault();
        status.className = 'status'; status.textContent = '';
        const bad = fields.filter((el) => !checkField(el));
        if (bad.length) {
          status.className = 'status bad';
          status.textContent = 'في ' + (bad.length === 1 ? 'حقل واحد' : bad.length === 2 ? 'حقلين' : bad.length + ' حقول') + ' محتاج تعديل. راجع الحقول المعلّمة وحاول تاني.';
          bad[0].focus(); return;
        }
        const v = (n: string) => form.elements[n].value.trim();
        const body = 'الاسم: ' + v('name') + '\nالموبايل: ' + digits(v('phone')) + (v('email') ? '\nالإيميل: ' + v('email') : '') + '\nالخدمة: ' + form.elements.service.value + '\n\n' + v('message');
        window.location.href = 'mailto:' + form.dataset.email + '?subject=' + encodeURIComponent('طلب جديد من موقع Blocksora') + '&body=' + encodeURIComponent(body);
        status.className = 'status ok';
        status.textContent = 'تمام. فتحنالك رسالة إيميل جاهزة، اضغط إرسال. ولو ما اتفتحتش كلمنا على واتساب.';
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
