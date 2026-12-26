/* Static archive: progressively enhance server-rendered article links. */
(() => {
  const board = document.querySelector('.news-board');
  // An article opened from the board carries only the board's view state.
  // Reconstruct the return URL from the trusted, site-relative back link.
  if (!board) {
    const back = document.querySelector('.news-article-page .back-link');
    if (!back) return;
    const params = new URLSearchParams(location.search);
    const target = new URL(back.href);
    const category = params.get('from_category');
    if (category && /^[a-z0-9-]+$/.test(category) && category !== 'all') target.hash = category;
    const query = params.get('from_q');
    const sort = params.get('from_sort');
    const page = Number(params.get('from_page'));
    if (query) target.searchParams.set('q', query);
    if (sort === 'oldest') target.searchParams.set('sort', sort);
    if (Number.isSafeInteger(page) && page > 1) target.searchParams.set('page', String(page));
    back.href = target.href;
    return;
  }
  const list = board.querySelector('#news-list');
  const entries = [...list.querySelectorAll('.news-list-entry')];
  const buttons = [...board.querySelectorAll('[data-category]')].filter(el => el.tagName === 'BUTTON');
  const input = board.querySelector('#news-search');
  const sort = board.querySelector('#news-sort');
  const count = board.querySelector('#news-count');
  const empty = board.querySelector('#news-empty');
  const pagination = board.querySelector('#news-pagination');
  const pageSize = 10;
  let page = 1;
  const originalLinks = new Map(entries.map(el => { const link = el.querySelector('a.news-list-row'); return [link, link.href]; }));
  const getCategory = () => {
    const hash = location.hash.slice(1);
    return buttons.some(b => b.dataset.category === hash) ? hash : 'all';
  };
  let category = getCategory();
  function readState() {
    const params = new URLSearchParams(location.search);
    category = getCategory();
    input.value = params.get('q') || '';
    sort.value = params.get('sort') === 'oldest' ? 'oldest' : 'newest';
    const requested = Number(params.get('page'));
    page = Number.isSafeInteger(requested) && requested > 0 ? requested : 1;
  }
  function saveState() {
    const url = new URL(location.href);
    const query = input.value;
    const values = {q: query, sort: sort.value === 'oldest' ? 'oldest' : '', page: page > 1 ? String(page) : ''};
    for (const [key, value] of Object.entries(values)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    url.hash = category === 'all' ? '' : category;
    if (url.href !== location.href) history.replaceState(history.state, '', url.href);
    for (const [link, original] of originalLinks) {
      const article = new URL(original);
      if (category !== 'all') article.searchParams.set('from_category', category);
      if (query) article.searchParams.set('from_q', query);
      if (sort.value === 'oldest') article.searchParams.set('from_sort', 'oldest');
      if (page > 1) article.searchParams.set('from_page', String(page));
      link.href = article.href;
    }
  }
  function render() {
    const query = input.value.trim().toLowerCase();
    const sorted = entries.slice().sort((a,b) => {
      const d = a.dataset.date.localeCompare(b.dataset.date);
      return sort.value === 'oldest' ? d : -d;
    });
    const matches = sorted.filter(el => (category === 'all' || el.dataset.category === category) && el.dataset.search.toLowerCase().includes(query));
    const pages = Math.max(1, Math.ceil(matches.length / pageSize));
    page = Math.min(Math.max(1, page), pages);
    saveState();
    const visible = new Set(matches.slice((page - 1) * pageSize, page * pageSize));
    for (const el of sorted) { el.hidden = !visible.has(el); list.appendChild(el); }
    for (const btn of buttons) btn.setAttribute('aria-pressed', String(btn.dataset.category === category));
    count.textContent = matches.length + (matches.length === 1 ? ' post' : ' posts');
    empty.hidden = matches.length !== 0;
    pagination.replaceChildren();
    pagination.hidden = pages <= 1;
    const add = (label, target, active, disabled) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.disabled = disabled;
      if (active) button.setAttribute('aria-current', 'page');
      button.addEventListener('click', () => { page = target; render(); count.scrollIntoView({block:'nearest'}); });
      pagination.append(button);
    };
    if (pages > 1) {
      add('Previous', page - 1, false, page === 1);
      const numbers = [...new Set([1, ...Array.from({length:5}, (_,i) => page - 2 + i).filter(n => n > 1 && n < pages), pages])].sort((a,b) => a-b);
      let last = 0;
      for (const n of numbers) {
        if (n - last > 1) { const dots = document.createElement('span'); dots.textContent = '…'; pagination.append(dots); }
        add(String(n), n, n === page, false); last = n;
      }
      add('Next', page + 1, false, page === pages);
    }
  }
  for (const btn of buttons) btn.addEventListener('click', () => {
    category = btn.dataset.category; page = 1;
    render();
  });
  input.addEventListener('input', () => { page = 1; render(); });
  sort.addEventListener('change', () => { page = 1; render(); });
  window.addEventListener('hashchange', () => { readState(); render(); });
  window.addEventListener('popstate', () => { readState(); render(); });
  for (const el of board.querySelectorAll('[data-news-controls]')) el.hidden = false;
  readState();
  render();
})();
