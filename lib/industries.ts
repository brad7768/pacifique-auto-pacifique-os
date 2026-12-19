import { HardHat, Pickaxe, Route, type LucideIcon } from 'lucide-react';

export type Industry = {
  slug: string; icon: LucideIcon; name: string; title: string; lead: string;
  needs: { t: string; d: string }[]; offer: { t: string; d: string; href: string }[]; services: string[];
};

/** Textes construits uniquement à partir des services et faits validés. */
export const INDUSTRIES: Industry[] = [
  {
    slug: 'btp', icon: HardHat, name: 'BTP & construction', title: 'Des chantiers qui ne s’arrêtent pas',
    lead: 'Camions bennes, agrégats RAZEL livrés au bon tonnage, pièces et maintenance : nous équipons et approvisionnons les entreprises du BTP au Cameroun.',
    needs: [
      { t: 'Des matériaux au bon tonnage', d: 'Chaque tonne manquante se paie en retard et en surcoût sur le chantier.' },
      { t: 'Des camions disponibles', d: 'Un porteur benne immobilisé ralentit toute la chaîne.' },
      { t: 'Des délais tenus', d: 'Livraisons et interventions doivent suivre le rythme du planning.' },
    ],
    offer: [
      { t: 'Agrégats RAZEL', d: 'Gravier 5/16, 16/25, 0/31, 10/15, 10/14 et sable de carrière. 1 tonne achetée = 1 tonne livrée.', href: '/solutions/agregats/' },
      { t: 'Camions bennes', d: 'SINOTRUK HOHAN 8×4 porteur benne et autres poids lourds neufs.', href: '/solutions/vehicules/' },
      { t: 'Maintenance', d: 'Entretien préventif et curatif, interventions d’urgence.', href: '/solutions/maintenance/' },
      { t: 'Financement', d: 'Alios Finance, sur 36 ou 48 mois.', href: '/solutions/financement/' },
    ],
    services: ['agregats', 'vehicules', 'maintenance'],
  },
  {
    slug: 'mines', icon: Pickaxe, name: 'Mines & carrières', title: 'Du matériel à la hauteur du terrain',
    lead: 'Poids lourds robustes, pièces d’origine et maintenance par des techniciens qualifiés : pour les exploitations qui travaillent dans les conditions les plus exigeantes.',
    needs: [
      { t: 'Des véhicules robustes', d: 'Pistes, charges lourdes et cadence soutenue usent vite le matériel.' },
      { t: 'Des pièces fiables', d: 'Une pièce de mauvaise qualité, c’est une panne de plus loin de tout atelier.' },
      { t: 'Un entretien rigoureux', d: 'La maintenance préventive est la clé de la disponibilité du parc.' },
    ],
    offer: [
      { t: 'Poids lourds neufs', d: 'Porteurs benne 8×4 et camions des grandes marques, sélectionnés pour les chantiers exigeants.', href: '/solutions/vehicules/' },
      { t: "Pièces d'origine", d: 'WABCO, MAHLE, BPW, Ren-Par, en stock à Douala.', href: '/solutions/pieces-services/' },
      { t: 'Maintenance', d: 'Diagnostic, réparation et entretien préventif.', href: '/solutions/maintenance/' },
      { t: 'Négoce international', d: 'Import de matériel et de marchandises, douane comprise.', href: '/solutions/negoce/' },
    ],
    services: ['vehicules', 'pieces', 'maintenance'],
  },
  {
    slug: 'transport', icon: Route, name: 'Transport & logistique', title: 'Des flottes qui roulent, des coûts maîtrisés',
    lead: 'Camions neufs, financement, pièces d’origine et maintenance : un seul partenaire pour faire grandir et entretenir votre flotte.',
    needs: [
      { t: 'Une flotte disponible', d: 'Un camion à l’arrêt, ce sont des livraisons perdues.' },
      { t: 'Une trésorerie préservée', d: 'Renouveler ses véhicules sans bloquer ses fonds propres.' },
      { t: 'Un interlocuteur unique', d: 'Achat, pièces et entretien suivis par la même équipe.' },
    ],
    offer: [
      { t: 'Camions neufs', d: 'SINOTRUK, Mercedes-Benz, Volvo, DAF, Renault Trucks, et semi-remorques Fruehauf.', href: '/solutions/vehicules/' },
      { t: 'Financement', d: 'Alios Finance, sur 36 ou 48 mois.', href: '/solutions/financement/' },
      { t: "Pièces d'origine", d: 'Stock renouvelé en permanence à Douala.', href: '/solutions/pieces-services/' },
      { t: 'Maintenance', d: 'Entretien préventif et curatif de vos poids lourds.', href: '/solutions/maintenance/' },
    ],
    services: ['vehicules', 'financement', 'pieces'],
  },
];
