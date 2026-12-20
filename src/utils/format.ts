const amountFormatter = new Intl.NumberFormat('ru-RU', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

interface DateParts {
  year: number;
  month: number;
  day: number;
}

/** Разбирает ISO-строку вручную, чтобы дата не «съезжала» из-за часового пояса. */
function parseIsoDate(iso: string): DateParts {
  const [datePart = ''] = iso.split('T');
  const [year = 0, month = 1, day = 1] = datePart.split('-').map(Number);
  return { year, month, day };
}

/** 13178600 → «131 786,00» (сумма в копейках, без знака валюты). */
export function formatKopecks(kopecks: number): string {
  return amountFormatter.format(kopecks / 100);
}

/** 13178600 → «131 786,00 ₽» */
export function formatMoney(kopecks: number): string {
  return `${formatKopecks(kopecks)} ₽`;
}

/** 2026-12-19 → «19.12.2026» */
export function formatDate(iso: string): string {
  const { year, month, day } = parseIsoDate(iso);
  return `${pad2(day)}.${pad2(month)}.${year}`;
}

/** Склонение существительных: pluralize(3, ['позиция', 'позиции', 'позиций']) → «позиции». */
export function pluralize(count: number, forms: [string, string, string]): string {
  const mod10 = Math.abs(count) % 10;
  const mod100 = Math.abs(count) % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
}
