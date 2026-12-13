// Leaf & Spine site: the hero loop, the preview dialog, store links by platform, and the reading-pace calculator.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero loop: plays only without reduced motion, only on screen, with a visible pause control.
  const loop = document.querySelector('.js-loop');
  const toggle = document.querySelector('.js-loop-toggle');
  if (loop && !reduce) {
    let userPaused = false;
    const setLabel = () => {
      if (!toggle) return;
      toggle.textContent = loop.paused ? 'Play' : 'Pause';
      toggle.setAttribute('aria-pressed', String(loop.paused));
    };
    const play = () => { if (!userPaused) loop.play().then(setLabel).catch(() => {}); };
    if (toggle) {
      toggle.hidden = false;
      toggle.addEventListener('click', () => {
        if (loop.paused) { userPaused = false; play(); } else { userPaused = true; loop.pause(); setLabel(); }
      });
    }
    // Start the video only after the page has loaded, so it never competes
    // with the poster (the largest image on the first screen).
    const start = () => {
      loop.preload = 'auto';
      if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
          entries.forEach((e) => { if (e.isIntersecting) play(); else { loop.pause(); setLabel(); } });
        }, { threshold: 0.25 }).observe(loop);
      } else play();
    };
    if (document.readyState === 'complete') setTimeout(start, 300);
    else window.addEventListener('load', () => setTimeout(start, 300), { once: true });
    document.addEventListener('visibilitychange', () => { if (document.hidden) loop.pause(); else play(); });
  }

  // Preview dialog.
  const dialog = document.getElementById('preview');
  if (dialog && typeof dialog.showModal === 'function') {
    const video = dialog.querySelector('video');
    document.querySelectorAll('.js-preview').forEach((b) => b.addEventListener('click', () => {
      dialog.showModal();
      if (video) video.play().catch(() => {});
    }));
    dialog.querySelector('.js-preview-close')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { if (video) video.pause(); });
  } else {
    document.querySelectorAll('.js-preview').forEach((b) => { b.hidden = true; });
  }

  // On a phone, lead with that phone's store.
  const ua = navigator.userAgent || '';
  const android = /Android/i.test(ua);
  if (android) {
    document.querySelectorAll('.actions').forEach((row) => {
      const a = row.querySelector('[data-store="android"]');
      const i = row.querySelector('[data-store="ios"]');
      if (a && i) {
        row.insertBefore(a, i);
        a.classList.replace('btn--secondary', 'btn--primary');
        i.classList.replace('btn--primary', 'btn--secondary');
      }
    });
  }

  // Reading-pace calculator (2027 guide).
  const calc = document.querySelector('.js-calc');
  if (calc) {
    const books = calc.querySelector('[name="books"]');
    const pages = calc.querySelector('[name="pages"]');
    const pace = calc.querySelector('[name="pace"]');
    const out = calc.querySelector('output');
    const detail = calc.querySelector('.js-calc-detail');
    const update = () => {
      const b = Math.max(0, Number(books.value) || 0);
      const p = Math.max(0, Number(pages.value) || 0);
      const s = Math.max(1, Number(pace.value) || 1);
      const minutesYear = (b * p / s) * 60;
      const perDay = Math.ceil(minutesYear / 365);
      const pagesDay = Math.ceil((b * p) / 365);
      out.textContent = b && p ? `About ${perDay} minutes a day` : 'Fill in all three';
      if (detail) detail.textContent = b && p ? `That is ${pagesDay} pages a day, or ${Math.round(minutesYear / 60)} hours across the year.` : '';
    };
    calc.addEventListener('input', update);
    update();
  }
})();
