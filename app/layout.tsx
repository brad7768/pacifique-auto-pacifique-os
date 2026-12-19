import type { Metadata, Viewport } from 'next';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource-variable/inter-tight';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer, WhatsAppButton } from '@/components/layout/Footer';
import { MotionRoot } from '@/components/ui/Motion';
import { SITE } from '@/lib/site';
import { PublicChrome } from '@/components/layout/PublicChrome';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Pacifique Auto — Camions, pièces, maintenance et agrégats à Douala', template: '%s | Pacifique Auto' },
  description:
    "Pacifique Auto SARL, à Douala depuis 2003 : vente de camions SINOTRUK et Mercedes-Benz, pièces d'origine, maintenance, agrégats RAZEL, financement Alios Finance et négoce international.",
  openGraph: { type: 'website', locale: 'fr_CM', siteName: SITE.name, images: ['/images/og-pacifique-auto.jpg'] },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = { themeColor: '#09183A' };

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutomotiveBusiness',
  name: SITE.legal,
  url: SITE.url,
  email: SITE.email,
  telephone: SITE.phones.map((p) => p.tel),
  foundingDate: '2003',
  address: { '@type': 'PostalAddress', streetAddress: 'Ngodi Akwa', addressLocality: 'Douala', addressCountry: 'CM' },
  openingHours: 'Mo-Sa 08:00-18:00',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body>
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2">Aller au contenu</a>
        <PublicChrome><Header /></PublicChrome>
        <main id="contenu">{children}</main>
        <PublicChrome>
          <Footer />
          <WhatsAppButton />
          <MotionRoot />
        </PublicChrome>
      </body>
    </html>
  );
}
