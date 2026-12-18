interface Hours {
  days: string[];
  opens: string;
  closes: string;
}

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const minutes = (time: string) => {
  const [hour = 0, minute = 0] = time.split(':').map(Number);
  return hour * 60 + minute;
};

const clock = (time: string) => {
  const [hour = 0, minute = 0] = time.split(':').map(Number);
  const suffix = hour >= 12 ? 'PM' : 'AM';
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${suffix}`;
};

function openLine(now: Date, hours: Hours[], utcOffset: number): string | null {
  const local = new Date(now.getTime() + utcOffset * 60_000);
  const today = local.getUTCDay();
  const minute = local.getUTCHours() * 60 + local.getUTCMinutes();
  const on = (day: number) => hours.find((entry) => entry.days.includes(DAYS[day % 7] ?? ''));

  const current = on(today);
  if (current && minute < minutes(current.opens)) return `We open today at ${clock(current.opens)}.`;
  if (current && minute < minutes(current.closes)) return `Open today until ${clock(current.closes)}.`;

  for (let ahead = 1; ahead <= 7; ahead += 1) {
    const next = on(today + ahead);
    if (!next) continue;
    const when = ahead === 1 ? 'tomorrow' : DAYS[(today + ahead) % 7];
    return `${current ? 'Closed now' : 'Closed today'}. We open ${when} at ${clock(next.opens)}.`;
  }
  return null;
}

for (const element of document.querySelectorAll<HTMLElement>('[data-open-now]')) {
  const hours = JSON.parse(element.dataset.openNow ?? '[]') as Hours[];
  const line = openLine(new Date(), hours, Number(element.dataset.utcOffset ?? 0));
  if (line) element.textContent = line;
}

export {};
