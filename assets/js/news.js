/* Static archive: progressively enhance server-rendered article links. */
(() => {
  const board = document.querySelector('.news-board');
  if (!board) return;
  const list = board.querySelector('#news-list');
  const entries = [...list.querySelectorAll('.news-list-entry')];
  const buttons = [...board.querySelectorAll('[data-category]')].filter(el => el.tagName === 'BUTTON');
  const input = board.querySelector('#news-search');
  const sort = board.querySelector('#news-sort');
  const count = board.querySelector('#news-count');
  const empty = board.querySelector('#news-empty');
  const pagination = board.querySelector('#news-pagination');
  const pageSize = 6;
  let page = 1;
  const getCategory = () => {
    const hash = location.hash.slice(1);
    return buttons.some(b => b.dataset.category === hash) ? hash : 'all';
  };
  let category = getCategory();
  function render() {
    const query = input.value.trim().toLowerCase();
    const sorted = entries.slice().sort((a,b) => {
      const d = a.dataset.date.localeCompare(b.dataset.date);
      return sort.value === 'oldest' ? d : -d;
    });
    const matches = sorted.filter(el => (category === 'all' || el.dataset.category === category) && el.dataset.search.toLowerCase().includes(query));
    const pages = Math.max(1, Math.ceil(matches.length / pageSize));
    page = Math.min(Math.max(1, page), pages);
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
    history.replaceState(null, '', location.pathname + location.search + (category === 'all' ? '' : '#' + category));
    render();
  });
  input.addEventListener('input', () => { page = 1; render(); });
  sort.addEventListener('change', () => { page = 1; render(); });
  window.addEventListener('hashchange', () => { category = getCategory(); page = 1; render(); });
  for (const el of board.querySelectorAll('[data-news-controls]')) el.hidden = false;
  render();
})();
