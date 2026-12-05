export type MediaType = 'movie' | 'tv' | (string & {});

export interface WatchQuery {
  s?: number | string | null;
  ep?: number | string | null;
}

export function year(date?: string | null): string {
  if (!date || typeof date !== 'string') return '';
  const y = date.slice(0, 4);
  return /^\d{4}$/.test(y) ? y : '';
}

export function formatDate(date?: string | number | Date | null): string {
  if (!date) return '';
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) {
    return typeof date === 'string' ? date : '';
  }
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function compactNumber(n?: number | string | null): string {
  if (n == null || n === '' || Number.isNaN(Number(n))) return '';
  return new Intl.NumberFormat('id-ID', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(Number(n));
}

export function detailPath(type: MediaType, id: number | string): string {
  const media = type === 'tv' ? 'tv' : 'movie';
  return `/detail/${media}/${encodeURIComponent(String(id))}`;
}

export function watchPath(type: MediaType, id: number | string, { s, ep }: WatchQuery = {}): string {
  const media = type === 'tv' ? 'tv' : 'movie';
  const base = `/watch/${media}/${encodeURIComponent(String(id))}`;
  if (media !== 'tv') return base;

  const params = new URLSearchParams();
  if (s != null && s !== '') params.set('s', String(s));
  if (ep != null && ep !== '') params.set('ep', String(ep));

  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}
