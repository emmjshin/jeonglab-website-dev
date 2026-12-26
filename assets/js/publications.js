(() => {
  const area = new URLSearchParams(location.search).get('area');
  const dir = document.querySelector('.publication-directory');
  if (!area || !dir) return;
  let total = 0, year = null, yearCount = 0;
  for (const el of dir.querySelectorAll('.publication-year, .paper')) {
    if (el.classList.contains('publication-year')) {
      if (year) year.hidden = yearCount === 0;
      year = el; yearCount = 0;
    } else {
      const match = (el.dataset.areas || '').split(' ').includes(area);
      el.hidden = !match;
      if (match) { total++; yearCount++; }
    }
  }
  if (year) year.hidden = yearCount === 0;
  dir.querySelector('#publication-filter-note').hidden = false;
  dir.querySelector('#publication-filter-empty').hidden = total !== 0;
})();
