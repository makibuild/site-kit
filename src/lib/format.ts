import type { Builder, SiteCommon } from './types';

export function peso(amount: number): string {
  return `₱${amount.toLocaleString('en-US')}`;
}

export function href(site: Pick<SiteCommon, 'basePath'>, path = '/'): string {
  const joined = `${site.basePath}${path}`.replace(/\/+$/, '');
  return `${joined}/`;
}

export function fillMessage(message: string, values: Record<string, string>): string {
  return message.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? '');
}

export function defaultValues(builder: Builder): Record<string, string> {
  const values: Record<string, string> = {};
  for (const field of builder.fields) {
    const chosen = field.options.find((option) => option.selected) ?? field.options[0];
    if (chosen) values[field.name] = chosen.value;
  }
  return values;
}

export function telHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '');
  return `tel:${digits.startsWith('0') ? `+63${digits.slice(1)}` : digits}`;
}
