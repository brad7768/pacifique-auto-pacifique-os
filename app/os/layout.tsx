import type { Metadata } from 'next';
import '@fontsource/inter/700.css';
import { ScenarioProvider } from '@/lib/os/scenario';
import { AccessProvider } from '@/lib/os/access';

export const metadata: Metadata = {
  title: { default: 'PacifiqueOS — Operate with Pacifique', template: '%s · PacifiqueOS' },
  description: 'PacifiqueOS, la couche opérationnelle numérique de Pacifique Auto : flotte, maintenance, pièces, achats, agrégats, finance et rapports.',
  robots: { index: false, follow: false },
};

export default function OSLayout({ children }: { children: React.ReactNode }) {
  return <AccessProvider><ScenarioProvider>{children}</ScenarioProvider></AccessProvider>;
}
