import { STUDIO } from './stock-studio';

/**
 * Véhicules en photo (photos transmises par Pacifique Auto).
 * Années, kilométrage, état et prix : à confirmer avant de les afficher.
 */
export type StockItem = {
  id: string; brand: string; model: string; body: 'Benne' | 'Plateau ridelles' | 'Camion léger' | 'Tracteur' | 'Engin de chantier'; config: string; color: string;
  /** Une entrée avec `video` affiche le clip (src = affiche sans extension). */
  photos: { src: string; alt: string; video?: string }[]; note?: string;
  /** Mise en avant commerciale, ex. « Offre du moment ». Jamais de prix barré ni de compte à rebours inventés. */
  offer?: string;
  /** Étiquettes courtes, ex. « Prêt à expédier ». */
  tags?: string[];
  /** État exact du véhicule, affiché tel quel. */
  condition?: string;
};

/** Photo du véhicule : version studio (fond du site) si elle existe, sinon la photo d’origine. */
const p = (name: string, alt: string) => ({ src: STUDIO.has(name) ? `/images/stock/studio/${name}` : `/images/stock/${name}`, alt });

const ITEMS: StockItem[] = [
  {
    id: 'sitrak-benne-blanc', brand: 'SINOTRUK', model: 'SITRAK', body: 'Benne', config: '8×4', color: 'Blanc',
    photos: [p('sitrak-benne-8x4-profil', 'SINOTRUK SITRAK benne 8×4 blanche, vue de profil')],
  },
  {
    id: 'howo-benne-blanc-8x4', brand: 'SINOTRUK', model: 'HOWO', body: 'Benne', config: '8×4', color: 'Blanc',
    photos: [p('howo-blanc-8x4-34', 'SINOTRUK HOWO benne 8×4 blanche, vue de trois quarts avant'), p('howo-blanc-8x4-profil', 'SINOTRUK HOWO benne 8×4 blanche, vue de profil')],
  },
  {
    id: 'howo-leger-blanc', brand: 'SINOTRUK', model: 'HOWO léger', body: 'Camion léger', config: 'plateau ridelles', color: 'Blanc',
    photos: [
      p('howo-leger-blanc-34', 'Camion léger SINOTRUK HOWO plateau à ridelles blanc, vue de trois quarts'),
      p('howo-leger-blanc-face', 'Camion léger SINOTRUK HOWO blanc, vue de face'),
      p('howo-leger-blanc-arriere-34', 'Camion léger SINOTRUK HOWO blanc, plateau vu de trois quarts arrière'),
      p('howo-leger-blanc-arriere-34b', 'Camion léger SINOTRUK HOWO blanc, autre vue arrière'),
      p('howo-leger-blanc-arriere', 'Camion léger SINOTRUK HOWO blanc, vue arrière'),
    ],
  },
  {
    id: 'howo-leger-rouge', brand: 'SINOTRUK', model: 'HOWO léger', body: 'Camion léger', config: 'plateau ridelles', color: 'Rouge',
    photos: [
      p('howo-leger-rouge-face', 'Camion léger SINOTRUK HOWO rouge, vue de face'),
      p('howo-leger-rouge-profil', 'Camion léger SINOTRUK HOWO rouge plateau à ridelles, vue de profil'),
      p('howo-leger-rouge-profil-g', 'Camion léger SINOTRUK HOWO rouge, profil gauche'),
      p('howo-leger-rouge-arriere-34', 'Camion léger SINOTRUK HOWO rouge, vue de trois quarts arrière'),
      p('howo-leger-rouge-arriere', 'Camion léger SINOTRUK HOWO rouge, vue arrière'),
    ],
  },
  {
    id: 'faw-leger', brand: 'FAW', model: 'Camion léger', body: 'Camion léger', config: 'plateau ridelles', color: 'Blanc',
    photos: [p('faw-leger-plateau-34', 'Camion léger FAW plateau à ridelles blanc, vue de trois quarts')],
  },
  {
    id: 'liugong-856h', brand: 'LiuGong', model: '856H', body: 'Engin de chantier', config: 'chargeuse sur pneus', color: 'Jaune',
    photos: [
      p('liugong-856h-profil', 'Chargeuse sur pneus LiuGong 856H, vue de profil'),
      p('liugong-856h-face', 'Chargeuse LiuGong 856H, godet au sol, vue avant'),
      p('liugong-856h-profil-godet', 'Chargeuse LiuGong 856H, godet levé, vue de profil'),
      p('liugong-856h-arriere-34', 'Chargeuse LiuGong 856H, vue de trois quarts arrière'),
      p('liugong-856h-arriere-34b', 'Chargeuse LiuGong 856H, autre vue de trois quarts arrière'),
      p('liugong-856h-arriere-34c', 'Chargeuse LiuGong 856H, vue arrière'),
      p('liugong-856h-arriere-34d', 'Chargeuse LiuGong 856H, trois quarts arrière droit'),
      p('liugong-856h-cabine', 'Cabine de la LiuGong 856H : joystick et commandes'),
      p('liugong-856h-cabine-volant', 'Cabine de la LiuGong 856H : volant et vue avant'),
      p('liugong-856h-cabine-siege', 'Cabine de la LiuGong 856H : poste de conduite'),
    ],
  },
  {
    id: 'sdlg-l956f', brand: 'SDLG', model: 'L956F', body: 'Engin de chantier', config: 'chargeuse sur pneus', color: 'Jaune',
    photos: [p('sdlg-l956f', 'Chargeuse sur pneus SDLG L956F devant un tas de gravier')],
  },
  {
    id: 'shantui-l68k', brand: 'SHANTUI', model: 'L68K', body: 'Engin de chantier', config: 'chargeuse sur pneus', color: 'Jaune',
    photos: [p('shantui-l68k', 'Chargeuse sur pneus SHANTUI L68K')],
  },
  {
    id: 'shantui-ssl85b', brand: 'SHANTUI', model: 'SSL85B', body: 'Engin de chantier', config: 'chargeuse compacte', color: 'Jaune',
    photos: [p('shantui-ssl85b', 'Chargeuse compacte SHANTUI SSL85B')],
  },
  {
    id: 'shantui-pelle', brand: 'SHANTUI', model: 'Pelle', body: 'Engin de chantier', config: 'sur chenilles', color: 'Jaune',
    photos: [p('shantui-pelle', 'Pelle hydraulique sur chenilles SHANTUI')],
  },
  {
    id: 'howo-benne-blanc', brand: 'SINOTRUK', model: 'HOWO', body: 'Benne', config: '6×4', color: 'Blanc et rouge',
    photos: [p('howo-blanc-34', 'SINOTRUK HOWO benne 6×4 blanc et rouge, vue de trois quarts'), p('howo-blanc-face', 'SINOTRUK HOWO benne blanc et rouge, vue de face')],
  },
  {
    id: 'howo-benne-vert', brand: 'SINOTRUK', model: 'HOWO', body: 'Benne', config: '8×4', color: 'Vert',
    photos: [p('howo-vert-8x4', 'SINOTRUK HOWO benne 8×4 verte, vue de trois quarts'), p('howo-vert-blanc-face', 'SINOTRUK HOWO vert et blanc et rouge, vue de face')],
  },
  {
    id: 'howo-benne-gris', brand: 'SINOTRUK', model: 'HOWO', body: 'Benne', config: '6×4', color: 'Gris',
    photos: [
      p('howo-gris-benne-34c', 'SINOTRUK HOWO benne 6×4 grise, vue de trois quarts avant'),
      p('howo-gris-benne-face', 'SINOTRUK HOWO benne grise, vue de face'),
      p('howo-gris-benne-profil', 'SINOTRUK HOWO benne grise, vue de profil'),
      p('howo-gris-benne-arriere', 'SINOTRUK HOWO benne grise, vue arrière'),
      p('howo-gris-benne-arriere-34', 'SINOTRUK HOWO benne grise, vue de trois quarts arrière'),
      p('howo-gris-benne-34', 'SINOTRUK HOWO benne grise, vue de trois quarts'),
      p('howo-gris-benne-34b', 'SINOTRUK HOWO benne grise, autre vue de trois quarts'),
      p('howo-gris-parc', 'Quatre SINOTRUK HOWO bennes grises alignées sur un parc'),
    ],
  },
  {
    id: 'howo-plateau-gris', brand: 'SINOTRUK', model: 'HOWO', body: 'Plateau ridelles', config: '8×4', color: 'Gris',
    offer: 'Offre du moment', tags: ['Prêt à expédier'], condition: 'Équipement neuf, châssis d’occasion',
    photos: [p('howo-gris-plateau-8x4', 'SINOTRUK HOWO 8×4 plateau à ridelles gris')],
  },
  {
    id: 'howo-tracteur', brand: 'SINOTRUK', model: 'HOWO', body: 'Tracteur', config: '6×4', color: 'Blanc',
    photos: [
      p('howo-tracteur-34', 'Tracteur routier SINOTRUK HOWO 6×4 blanc, vue de trois quarts avant'),
      p('howo-tracteur-arriere-34', 'Tracteur SINOTRUK HOWO 6×4, châssis et sellette, vue arrière'),
    ],
  },
  {
    id: 'hohan-n7', brand: 'SINOTRUK', model: 'HOHAN N7', body: 'Tracteur', config: '6×4', color: 'Blanc',
    photos: [
      p('hohan-n7-tracteur', 'Tracteurs routiers SINOTRUK HOHAN N7 6×4 blancs'),
      { src: '/videos/hohan-n7-tracteur', alt: 'Vidéo : tracteur SINOTRUK HOHAN N7 sur route', video: '/videos/hohan-n7-tracteur.mp4' },
    ],
  },
  {
    id: 'faw-jh6', brand: 'FAW', model: 'JH6 420', body: 'Tracteur', config: '6×4', color: 'Blanc',
    photos: [
      p('faw-jh6-profil', 'Tracteur routier FAW JH6 420 ch 6×4 blanc, vue de profil'),
      p('faw-jh6-face', 'Tracteur FAW JH6, vue de face'),
      p('faw-jh6-detail-roue', 'FAW JH6 : roue et pneumatique avant'),
      p('faw-jh6-detail-suspension', 'FAW JH6 : suspension arrière à lames et pneus moteurs'),
      p('faw-jh6-detail-reservoirs', 'FAW JH6 : réservoirs et équipements du châssis'),
      p('faw-jh6-detail-chassis', 'FAW JH6 : châssis et équipements derrière la cabine'),
      { src: '/videos/faw-jh6-details', alt: 'Vidéo : le long du tracteur FAW JH6, roues, réservoir et châssis', video: '/videos/faw-jh6-details.mp4' },
    ],
  },
  {
    id: 'sitrak-tracteur', brand: 'SINOTRUK', model: 'SITRAK C7H', body: 'Tracteur', config: '6×4', color: 'Blanc',
    photos: [
      p('sitrak-c7h-face', 'Tracteur routier SINOTRUK SITRAK C7H blanc, vue de trois quarts avant'),
      p('sitrak-c7h-arriere', 'Tracteur SITRAK C7H, vue arrière avec sellette'),
      { src: '/videos/sitrak-tracteur', alt: 'Vidéo : tour du tracteur SINOTRUK SITRAK blanc', video: '/videos/sitrak-tracteur.mp4' },
    ],
  },
  {
    id: 'howo-benne-jaune', brand: 'SINOTRUK', model: 'HOWO', body: 'Benne', config: '6×4', color: 'Jaune',
    photos: [
      p('howo-jaune-34', 'SINOTRUK HOWO benne 6×4 jaune, vue de trois quarts avant'),
      p('howo-jaune-face', 'SINOTRUK HOWO benne jaune, vue de face'),
      p('howo-jaune-arriere-34', 'SINOTRUK HOWO benne jaune, vue de trois quarts arrière'),
    ],
  },
  {
    id: 'shacman-benne', brand: 'SHACMAN', model: 'F3000', body: 'Benne', config: '8×4', color: 'Orange',
    photos: [
      p('shacman-orange-34', 'SHACMAN F3000 benne 8×4 orange, vue de trois quarts avant'),
      p('shacman-f3000-profil', 'SHACMAN F3000 benne 8×4 orange, vue de profil'),
      p('shacman-f3000-face', 'SHACMAN F3000 benne orange, vue de face'),
      p('shacman-orange-arriere-34', 'SHACMAN F3000 benne orange, vue de trois quarts arrière'),
      p('shacman-orange-arriere', 'SHACMAN F3000 benne orange, vue arrière'),
    ],
  },
  {
    id: 'shacman-benne-rouge', brand: 'SHACMAN', model: 'F3000', body: 'Benne', config: '8×4', color: 'Rouge',
    photos: [
      p('shacman-rouge-34', 'SHACMAN F3000 benne 8×4 rouge, vue de trois quarts avant gauche'),
      p('shacman-rouge-34-droite', 'SHACMAN F3000 benne 8×4 rouge, vue de trois quarts avant droite'),
    ],
  },
];

const BODY_ORDER = ['Benne', 'Plateau ridelles', 'Camion léger', 'Tracteur', 'Engin de chantier'];
/** Offres en premier, puis regroupé par carrosserie, marque et modèle. */
export const STOCK = [...ITEMS].sort((a, b) =>
  Number(!!b.offer) - Number(!!a.offer) ||
  BODY_ORDER.indexOf(a.body) - BODY_ORDER.indexOf(b.body) || a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model));
