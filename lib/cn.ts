import clsx, { type ClassValue } from 'clsx';
export const cn = (...v: ClassValue[]) => clsx(v);
export const fcfa = (n: number) => new Intl.NumberFormat('fr-FR').format(n).replace(/\u202f|\u00a0/g, ' ') + ' FCFA';
export const num = (n: number) => new Intl.NumberFormat('fr-FR').format(n).replace(/\u202f|\u00a0/g, ' ');
