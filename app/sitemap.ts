import type { MetadataRoute } from 'next';
import { SITE, NAV } from '@/lib/site';
import { getPosts } from '@/lib/posts';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/solutions/', '/industries/', '/ressources/actualites/'];
  for (const g of NAV) { pages.push(g.href); for (const i of g.items ?? []) pages.push(i.href); }
  for (const p of getPosts()) pages.push(`/ressources/actualites/${p.slug}/`);
  return [...new Set(pages)].map((p) => ({ url: SITE.url + p, changeFrequency: 'monthly', priority: p === '/' ? 1 : 0.8 }));
}
