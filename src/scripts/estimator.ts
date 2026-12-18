interface Rate {
  name: string;
  weekday: number;
  weekend: number;
  capacity?: string;
}

interface Config {
  rates: Record<string, Rate>;
  periods: { weekday: string; weekend: string };
  blocks?: Record<string, { extra: number; text: string }>;
  suffix: string;
}

const peso = (amount: number) => `₱${amount.toLocaleString('en-US')}`;

for (const root of document.querySelectorAll<HTMLElement>('[data-estimator]')) {
  const config = JSON.parse(root.dataset.estimator ?? '{}') as Config;
  const total = root.querySelector<HTMLElement>('[data-estimate-total]');
  const detail = root.querySelector<HTMLElement>('[data-estimate-detail]');
  const select = root.querySelector<HTMLSelectElement>('select');
  const checked = (name: string) => root.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)?.value;

  const update = () => {
    const rate = config.rates[select?.value ?? ''];
    if (!rate || !total || !detail) return;
    const period = checked('period') === 'weekend' ? 'weekend' : 'weekday';
    const base = rate[period];

    if (config.blocks) {
      const block = config.blocks[checked('block') ?? ''];
      if (!block) return;
      total.textContent = peso(base + block.extra);
      detail.textContent = `${rate.name} (${rate.capacity}), ${config.periods[period]}, ${block.text}. ${config.suffix}`;
      return;
    }

    const nights = Number(checked('nights') ?? 1);
    total.textContent = peso(base * nights);
    detail.textContent = `${rate.name}, ${nights} ${nights === 1 ? 'night' : 'nights'} at ${peso(base)} (${config.periods[period]} rate). ${config.suffix}`;
  };

  root.addEventListener('change', update);
  update();
}

export {};
