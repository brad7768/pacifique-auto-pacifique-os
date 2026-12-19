export { fcfa, num } from '@/lib/cn';

const TZ = 'Africa/Douala';
export const dt = (t: number) => new Intl.DateTimeFormat('fr-FR', { timeZone: TZ, day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(t).replace(',', ' ·');
export const time = (t: number) => new Intl.DateTimeFormat('fr-FR', { timeZone: TZ, hour: '2-digit', minute: '2-digit' }).format(t);
export const day = (t: number) => new Intl.DateTimeFormat('fr-FR', { timeZone: TZ, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(t);
export const dateOnly = (t: number) => new Intl.DateTimeFormat('fr-FR', { timeZone: TZ, day: '2-digit', month: 'short', year: 'numeric' }).format(t);
export const kg = (n: number) => new Intl.NumberFormat('fr-FR').format(n).replace(/\u202f|\u00a0/g, ' ') + ' kg';
export const pct = (n: number) => `${Math.round(n)} %`;
/** Distance temporelle relative à l'horloge de démo. */
export const ago = (t: number, now: number) => {
  const m = Math.max(0, Math.round((now - t) / 60_000));
  if (m < 1) return 'à l’instant';
  if (m < 60) return `il y a ${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `il y a ${h} h`;
  return `il y a ${Math.floor(h / 24)} j`;
};
