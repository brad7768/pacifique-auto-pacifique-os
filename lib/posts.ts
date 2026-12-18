import fs from 'node:fs';
import path from 'node:path';

/**
 * Articles du blog « Actualités ».
 * Chaque article est un fichier Markdown dans content/actualites/<slug>.md, avec un en-tête :
 *
 * ---
 * title: Titre de l'article
 * date: 2027-01-15
 * excerpt: Résumé en une phrase
 * category: Entreprise
 * image: /images/mon-image.webp   (facultatif)
 * ---
 *
 * Un outil de publication automatique n'a qu'à déposer ce fichier dans le dépôt :
 * Netlify reconstruit le site et l'article apparaît.
 */
export type Post = { slug: string; title: string; date: string; excerpt: string; category: string; image?: string; body: string };

const DIR = path.join(process.cwd(), 'content', 'actualites');

function parse(file: string): Post {
  const raw = fs.readFileSync(path.join(DIR, file), 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const meta: Record<string, string> = {};
  for (const line of (m?.[1] ?? '').split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
  }
  return {
    slug: file.replace(/\.md$/, ''), title: meta.title ?? file, date: meta.date ?? '', excerpt: meta.excerpt ?? '',
    category: meta.category ?? 'Actualité', image: meta.image || undefined, body: (m?.[2] ?? raw).trim(),
  };
}

export function getPosts(): Post[] {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR).filter((f) => f.endsWith('.md')).map(parse).sort((a, b) => b.date.localeCompare(a.date));
}

export const fmtDate = (iso: string) => iso ? new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

/** Markdown minimal : titres ##, listes -, paragraphes, **gras**, liens [texte](url). */
export function mdToHtml(md: string): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inline = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[(.+?)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g, '<a href="$2">$1</a>');
  return md.split(/\n{2,}/).map((b) => {
    if (/^###? /.test(b)) return `<h2>${inline(b.replace(/^###? /, ''))}</h2>`;
    if (/^- /.test(b)) return `<ul>${b.split('\n').map((l) => `<li>${inline(l.replace(/^- /, ''))}</li>`).join('')}</ul>`;
    return `<p>${inline(b).replace(/\n/g, '<br/>')}</p>`;
  }).join('');
}
