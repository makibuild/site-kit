for (const list of document.querySelectorAll<HTMLElement>('[data-tabs]')) {
  const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]'));

  const activate = (target: HTMLButtonElement) => {
    for (const tab of tabs) {
      const active = tab === target;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute('aria-controls') ?? '');
      if (panel) panel.hidden = !active;
    }
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const step = event.key === 'ArrowRight' ? 1 : -1;
      const next = tabs[(index + step + tabs.length) % tabs.length];
      if (!next) return;
      activate(next);
      next.focus();
    });
  });
}
