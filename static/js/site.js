(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('novadocs-theme');
  const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  root.dataset.theme = storedTheme || preferredTheme;
  const syncTheme = () => {
    const dark = root.dataset.theme === 'dark';
    themeButton?.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    themeButton?.setAttribute('title', dark ? 'Switch to light theme' : 'Switch to dark theme');
  };
  syncTheme();
  themeButton?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('novadocs-theme', root.dataset.theme);
    syncTheme();
  });

  document.querySelectorAll('.nav-group-title').forEach(button => button.addEventListener('click', () => {
    const list = button.nextElementSibling;
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    list.hidden = open;
  }));

  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('mobile-backdrop');
  const menu = document.getElementById('mobile-menu');
  const closeMenu = () => { sidebar?.classList.remove('is-open'); backdrop?.classList.remove('is-visible'); menu?.setAttribute('aria-expanded', 'false'); };
  menu?.addEventListener('click', () => {
    const open = sidebar.classList.toggle('is-open');
    backdrop.classList.toggle('is-visible', open);
    menu.setAttribute('aria-expanded', String(open));
  });
  backdrop?.addEventListener('click', closeMenu);
  sidebar?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

  const dialog = document.getElementById('search-dialog');
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  const openSearch = () => { if (!dialog.open) dialog.showModal(); input.focus(); };
  document.getElementById('search-trigger')?.addEventListener('click', openSearch);
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openSearch(); }
    if (event.key === 'Escape') closeMenu();
  });
  let searchIndex;
  const loadIndex = async () => {
    if (!searchIndex) {
      const response = await fetch(dialog.dataset.indexUrl);
      if (!response.ok) throw new Error('Search index unavailable');
      searchIndex = (await response.json()).pages;
    }
    return searchIndex;
  };
  let selected = 0;
  const renderResults = async query => {
    results.replaceChildren(); selected = 0;
    if (!query.trim()) { results.innerHTML = '<p class="search-hint">Search pages by title, category, or content.</p>'; return; }
    try {
      const terms = query.toLowerCase().trim().split(/\s+/);
      const matches = (await loadIndex()).map(page => {
        const haystack = `${page.title} ${page.description} ${page.section} ${page.content}`.toLowerCase();
        return { page, score: terms.reduce((n, term) => n + (haystack.includes(term) ? 1 : -2) + (page.title.toLowerCase().includes(term) ? 4 : 0), 0) };
      }).filter(item => item.score > 0).sort((a,b) => b.score-a.score).slice(0,8);
      if (!matches.length) { results.innerHTML = '<p class="search-hint">No matching pages. Try another phrase.</p>'; return; }
      matches.forEach(({page}, i) => {
        const link = document.createElement('a'); link.className = 'search-result'; link.href = page.url; link.setAttribute('role','option'); link.setAttribute('aria-selected', String(i===0));
        const title = document.createElement('strong'); title.textContent = page.title;
        const meta = document.createElement('span'); meta.textContent = `${page.section} · ${page.description}`;
        link.append(title,meta); results.append(link);
      });
    } catch { results.innerHTML = '<p class="search-hint">Search could not load. Reload the page and try again.</p>'; }
  };
  input?.addEventListener('input', () => renderResults(input.value));
  input?.addEventListener('keydown', event => {
    const links = [...results.querySelectorAll('.search-result')];
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault(); selected = (selected + (event.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
      links.forEach((link,i) => link.setAttribute('aria-selected', String(i===selected))); links[selected]?.scrollIntoView({block:'nearest'});
    } else if (event.key === 'Enter' && links.length) { event.preventDefault(); links[selected]?.click(); }
  });
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog?.addEventListener('close', () => { input.value = ''; renderResults(''); });

  document.querySelectorAll('.prose pre').forEach(pre => {
    const code = pre.querySelector('code'); if (!code) return;
    const button = document.createElement('button'); button.className='copy-button'; button.type='button'; button.textContent='Copy'; button.setAttribute('aria-label','Copy code to clipboard');
    button.addEventListener('click', async () => {
      try {
        try { await navigator.clipboard.writeText(code.innerText); }
        catch {
          const field = document.createElement('textarea');
          field.value = code.innerText; field.setAttribute('readonly', '');
          field.style.position = 'fixed'; field.style.opacity = '0';
          document.body.append(field); field.select();
          const copied = document.execCommand('copy'); field.remove();
          if (!copied) throw new Error('Clipboard is unavailable');
        }
        button.textContent='Copied'; setTimeout(()=>button.textContent='Copy',1600);
      } catch { button.textContent='Select code'; }
    }); pre.append(button);
  });

  const progress = document.getElementById('reading-progress'); const backTop = document.getElementById('back-top');
  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.width = `${max > 0 ? Math.min(100, scrollY/max*100) : 0}%`;
    backTop?.classList.toggle('is-visible', scrollY > 480);
  };
  addEventListener('scroll', updateScroll, {passive:true}); updateScroll();
  backTop?.addEventListener('click', () => scrollTo({top:0,behavior:'smooth'}));

  const headings = [...document.querySelectorAll('.prose h2[id],.prose h3[id]')];
  if ('IntersectionObserver' in window && headings.length) {
    const links = new Map([...document.querySelectorAll('.toc a')].map(a => [a.hash.slice(1),a]));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { links.forEach(link=>link.classList.remove('toc-active')); links.get(entry.target.id)?.classList.add('toc-active'); }
    }), {rootMargin:'-12% 0px -75% 0px'});
    headings.forEach(heading=>observer.observe(heading));
  }
})();
