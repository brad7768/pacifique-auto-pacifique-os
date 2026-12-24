'use client';
import { usePathname } from 'next/navigation';

/** Masque l'habillage du site public (en-tête, pied de page, WhatsApp, défilement doux) dans PacifiqueOS (/os). */
export function PublicChrome({ children }: { children: React.ReactNode }) {
  const path = usePathname() ?? '';
  if (path === '/os' || path.startsWith('/os/')) return null;
  return <>{children}</>;
}
