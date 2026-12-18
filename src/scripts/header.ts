const header = document.querySelector<HTMLElement>('[data-header]');

if (header) {
  const sync = () => header.classList.toggle('is-scrolled', window.scrollY > 28);
  window.addEventListener('scroll', sync, { passive: true });
  sync();
}
