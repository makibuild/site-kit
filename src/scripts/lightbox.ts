const lightbox = document.querySelector<HTMLDialogElement>('[data-lightbox]');
const image = lightbox?.querySelector<HTMLImageElement>('[data-lightbox-img]');
const caption = lightbox?.querySelector<HTMLElement>('[data-lightbox-cap]');
const triggers = Array.from(document.querySelectorAll<HTMLElement>('[data-gallery-src]'));

if (lightbox && image && caption && triggers.length) {
  let current = 0;

  const show = (index: number) => {
    current = (index + triggers.length) % triggers.length;
    const item = triggers[current];
    if (!item) return;
    image.src = item.dataset.gallerySrc ?? '';
    image.alt = item.dataset.galleryAlt ?? '';
    caption.textContent = item.dataset.galleryCap ?? '';
  };

  triggers.forEach((trigger, index) => {
    trigger.addEventListener('click', () => {
      show(index);
      lightbox.showModal();
    });
  });

  lightbox.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => show(current - 1));
  lightbox.querySelector('[data-lightbox-next]')?.addEventListener('click', () => show(current + 1));
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
}
