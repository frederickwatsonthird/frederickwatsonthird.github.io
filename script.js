/* Frederick (Rick) Watson — Portfolio Interactions */
(function () {
  // Mobile navigation toggle
  const navToggle = document.querySelector('[data-nav-toggle]');
  const navLinks = document.querySelector('[data-nav-links]');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('open');
    });
  }

  // Generic accessible tab / switcher groups
  document.querySelectorAll('[data-switcher]').forEach((group) => {
    const buttons = Array.from(group.querySelectorAll('[role="tab"]'));
    const panels = Array.from(group.querySelectorAll('[role="tabpanel"]'));

    function activate(index) {
      buttons.forEach((btn, i) => {
        const selected = i === index;
        btn.setAttribute('aria-selected', String(selected));
        btn.tabIndex = selected ? 0 : -1;
      });
      panels.forEach((panel, i) => {
        panel.classList.toggle('active', i === index);
      });
    }

    buttons.forEach((btn, i) => {
      btn.addEventListener('click', () => activate(i));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = (i + 1) % buttons.length;
          activate(next);
          buttons[next].focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = (i - 1 + buttons.length) % buttons.length;
          activate(prev);
          buttons[prev].focus();
        }
      });
    });
  });

  // Lightbox for high-res concept boards (Street Fighter x Jordan)
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
    const lbImg = lightbox.querySelector('.lightbox-img');
    const lbTitle = lightbox.querySelector('.lightbox-title');
    const btnClose = lightbox.querySelector('[data-lb-close]');
    const btnPrev = lightbox.querySelector('[data-lb-prev]');
    const btnNext = lightbox.querySelector('[data-lb-next]');
    let currentIdx = 0;
    let lastFocus = null;

    // Deduplicate unique gallery items by src for prev/next cycling
    const uniqueItems = [];
    const seen = new Set();
    triggers.forEach((el) => {
      const src = el.getAttribute('data-lightbox-src');
      const title = el.getAttribute('data-lightbox-title') || '';
      if (!seen.has(src)) {
        seen.add(src);
        uniqueItems.push({ src, title });
      }
    });

    function show(idx) {
      currentIdx = (idx + uniqueItems.length) % uniqueItems.length;
      const item = uniqueItems[currentIdx];
      lbImg.src = item.src;
      lbImg.alt = item.title;
      lbTitle.textContent = item.title;
    }

    function open(src) {
      lastFocus = document.activeElement;
      const idx = uniqueItems.findIndex((x) => x.src === src);
      show(idx >= 0 ? idx : 0);
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      btnClose.focus();
    }

    function close() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    }

    triggers.forEach((el) => {
      el.addEventListener('click', () => open(el.getAttribute('data-lightbox-src')));
    });

    btnClose.addEventListener('click', close);
    btnPrev.addEventListener('click', () => show(currentIdx - 1));
    btnNext.addEventListener('click', () => show(currentIdx + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) close();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(currentIdx + 1);
      if (e.key === 'ArrowLeft') show(currentIdx - 1);
    });
  }
})();
