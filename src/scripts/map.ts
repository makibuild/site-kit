const frame = document.querySelector<HTMLElement>('[data-map]');
const layer = frame?.querySelector<HTMLElement>('[data-map-layer]');

if (frame && layer) {
  const halfWidth = layer.offsetWidth / 2;
  const halfHeight = layer.offsetHeight / 2;
  const at = { x: 0, y: 0 };
  let drag: { x: number; y: number; startX: number; startY: number } | null = null;

  const clamp = (value: number, low: number, high: number) => (high < low ? 0 : Math.max(low, Math.min(high, value)));

  const move = (x: number, y: number) => {
    const box = frame.getBoundingClientRect();
    at.x = clamp(x, box.width / 2 - halfWidth, halfWidth - box.width / 2);
    at.y = clamp(y, box.height / 2 - halfHeight, halfHeight - box.height / 2);
    layer.style.transform = `translate(${at.x}px, ${at.y}px)`;
  };

  const endDrag = () => {
    drag = null;
    frame.classList.remove('is-dragging');
  };

  frame.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch' || event.button !== 0) return;
    frame.setPointerCapture(event.pointerId);
    drag = { x: event.clientX, y: event.clientY, startX: at.x, startY: at.y };
    frame.classList.add('is-dragging');
  });
  frame.addEventListener('pointermove', (event) => {
    if (!drag) return;
    move(drag.startX + event.clientX - drag.x, drag.startY + event.clientY - drag.y);
  });
  frame.addEventListener('pointerup', endDrag);
  frame.addEventListener('pointercancel', endDrag);
  frame.addEventListener('keydown', (event) => {
    const steps: Record<string, [number, number]> = {
      ArrowLeft: [48, 0],
      ArrowRight: [-48, 0],
      ArrowUp: [0, 48],
      ArrowDown: [0, -48],
    };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    move(at.x + step[0], at.y + step[1]);
  });
  document.querySelector('[data-map-recenter]')?.addEventListener('click', () => move(0, 0));
  window.addEventListener('resize', () => move(at.x, at.y));
}

export {};
