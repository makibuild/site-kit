const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter]'));
const items = Array.from(document.querySelectorAll<HTMLElement>('[data-category]'));

function applyFilter(key: string) {
  for (const tab of tabs) {
    const active = tab.dataset.filter === key;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-pressed', String(active));
  }
  for (const item of items) {
    item.hidden = key !== 'all' && item.dataset.category !== key;
  }
}

if (tabs.length > 0 && items.length > 0) {
  for (const tab of tabs) {
    tab.addEventListener('click', () => applyFilter(tab.dataset.filter ?? 'all'));
  }
  const hash = window.location.hash.replace('#', '');
  const match = tabs.find((tab) => tab.dataset.filter === hash);
  if (match?.dataset.filter) applyFilter(match.dataset.filter);
}

export {};
