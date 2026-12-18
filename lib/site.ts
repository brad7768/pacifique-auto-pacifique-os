/** Faits validés (repris du site publié). Tout ce qui n'est pas ici doit être confirmé avant publication. */
export const SITE = {
  name: 'Pacifique Auto',
  legal: 'Pacifique Auto SARL',
  tagline: "L'excellence à votre service",
  url: 'https://pacifiqueauto.cm',
  phones: [
    { label: '696 651 116', tel: '+237696651116' },
    { label: '691 404 230', tel: '+237691404230' },
    { label: '670 30 38 65', tel: '+237670303865' },
  ],
  whatsapp: '237696651116',
  email: 'pacifiqueauto7@gmail.com',
  address: 'Ngodi Akwa, Douala, Cameroun',
  depot: 'Yassa, Douala — ouverture avril 2026',
  hours: 'Lun – Sam : 08h00 – 18h00',
  announcement: 'Notre dépôt de Yassa, Douala ouvre en avril 2026 — agrégats RAZEL disponibles sur place',
};

export type NavItem = { label: string; href: string; desc?: string };
export type NavGroup = { label: string; href: string; items?: NavItem[] };

export const NAV: NavGroup[] = [
  {
    label: 'Solutions', href: '/solutions/', items: [
      { label: 'Véhicules', href: '/solutions/vehicules/', desc: 'Camions SINOTRUK, Mercedes-Benz et plus' },
      { label: 'Pièces & services', href: '/solutions/pieces-services/', desc: "Pièces d'origine certifiées" },
      { label: 'Maintenance', href: '/solutions/maintenance/', desc: 'Entretien préventif et curatif' },
      { label: 'Agrégats RAZEL', href: '/solutions/agregats/', desc: 'Gravier et sable de carrière' },
      { label: 'Financement', href: '/solutions/financement/', desc: 'Avec Alios Finance, 36 ou 48 mois' },
      { label: 'Négoce international', href: '/solutions/negoce/', desc: 'Import, export et douane' },
    ],
  },
  {
    label: 'Industries', href: '/industries/', items: [
      { label: 'BTP & construction', href: '/industries/btp/' },
      { label: 'Mines & carrières', href: '/industries/mines/' },
      { label: 'Transport & logistique', href: '/industries/transport/' },
    ],
  },
  { label: 'Marques', href: '/marques/' },
  { label: 'Réseau', href: '/reseau/' },
  { label: 'Projets', href: '/projets/' },
  { label: 'À propos', href: '/a-propos/' },
  { label: 'Contact', href: '/contact/' },
];

/** Pages livrées dans cette version. Les autres liens mènent à une page « en préparation ». */
export const LIVE = ['/', '/solutions/vehicules/', '/contact/'];
