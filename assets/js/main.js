(() => {
  const root = document.documentElement;
  const langBtn = document.getElementById('langBtn');
  const themeBtn = document.getElementById('themeBtn');

  function applyLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    try { localStorage.setItem('site-lang', lang); } catch (_) {}
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeBtn) themeBtn.textContent = theme === 'light' ? '☾ Dark' : '☀ Light';
    try { localStorage.setItem('site-theme', theme); } catch (_) {}
  }

  // Restore saved preferences
  try {
    const savedLang = localStorage.getItem('site-lang');
    if (savedLang === 'zh' || savedLang === 'en') applyLang(savedLang);
    const savedTheme = localStorage.getItem('site-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      applyTheme(savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      applyTheme('dark');
    }
  } catch (_) {}

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      applyLang(root.getAttribute('data-lang') === 'zh' ? 'en' : 'zh');
    });
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      applyTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
    });
  }

  // Dexterous hand thumbnail view switcher
  const dexThumb = document.getElementById('dexThumb');
  const dexImg = document.getElementById('dexImg');
  document.querySelectorAll('[data-dex-src]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-dex-src]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const src = btn.getAttribute('data-dex-src');
      if (dexImg && src) dexImg.src = src;
      if (dexThumb && src) dexThumb.setAttribute('data-lightbox', src);
    });
  });

  // Lightbox viewer
  const lb = document.getElementById('lightbox');
  if (lb) {
    let lbImg = null;
    document.querySelectorAll('[data-lightbox]').forEach(el => {
      el.addEventListener('click', () => {
        const src = el.getAttribute('data-lightbox');
        if (!src) return;
        if (!lbImg) {
          lbImg = document.createElement('img');
          lbImg.alt = 'Enlarged preview';
          lb.appendChild(lbImg);
        }
        lbImg.src = src;
        lb.classList.add('open');
      });
    });

    lb.addEventListener('click', () => lb.classList.remove('open'));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') lb.classList.remove('open');
    });
  }
})();
