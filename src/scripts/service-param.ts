const host = document.querySelector<HTMLElement>('[data-service-map]');

if (host) {
  const select = host.querySelector<HTMLSelectElement>('select[name="visit"]');
  const map = JSON.parse(host.dataset.serviceMap || '{}') as Record<string, string>;
  const service = new URLSearchParams(window.location.search).get('service');
  if (select && service && map[service]) {
    select.value = map[service];
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

export {};
