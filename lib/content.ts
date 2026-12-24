import { Truck, Package, Wrench, Mountain, Landmark, Globe2, type LucideIcon } from 'lucide-react';

export type Service = { key: string; icon: LucideIcon; title: string; promise: string; points: string[]; href: string; cta: string };

/** Les 6 métiers — textes issus du site publié, reformulés pour être courts et clairs. */
export const SERVICES: Service[] = [
  {
    key: 'agregats', icon: Mountain, title: 'Gravier, gravats & sable', href: '/solutions/agregats/', cta: 'Commander des agrégats',
    promise: '1 tonne achetée = 1 tonne livrée. Sans tricherie sur le tonnage.',
    points: ['Gravier 5/16, 16/25, 0/31, 10/15, 10/14', 'Gravats et sable de carrière', 'Livraison sur chantier ou enlèvement'],
  },
  {
    key: 'pieces', icon: Package, title: 'Pièces de rechange', href: '/solutions/pieces-services/', cta: 'Trouver une pièce',
    promise: 'Pièces d’origine pour camions et voitures, en stock à Douala.',
    points: ['WABCO, MAHLE, BPW, Ren-Par', 'Stock renouvelé en permanence', 'Conseil sur la bonne référence'],
  },
  {
    key: 'vehicules', icon: Truck, title: 'Véhicules', href: '/solutions/vehicules/', cta: 'Voir les véhicules',
    promise: 'Des poids lourds neufs, choisis pour les chantiers exigeants.',
    points: ['SINOTRUK HOHAN 8×4 porteur benne', 'Mercedes-Benz, Volvo, DAF, Renault Trucks', 'Livraison via CFAO Mobility'],
  },
  {
    key: 'maintenance', icon: Wrench, title: 'Maintenance', href: '/solutions/maintenance/', cta: 'Planifier une intervention',
    promise: 'Entretien préventif et curatif pour réduire vos immobilisations.',
    points: ['Diagnostic et réparation', 'Techniciens qualifiés poids lourds', 'Interventions d’urgence'],
  },
  {
    key: 'financement', icon: Landmark, title: 'Financement', href: '/solutions/financement/', cta: 'Étudier un financement',
    promise: 'Financez votre camion neuf avec notre partenaire Alios Finance.',
    points: ['Durée de 36 ou 48 mois', 'Dossier accompagné par nos équipes', 'Véhicule + maintenance en une offre'],
  },
  {
    key: 'negoce', icon: Globe2, title: 'Négoce international', href: '/solutions/negoce/', cta: 'Parler à un expert',
    promise: 'Import et export de marchandises et de véhicules, délais maîtrisés.',
    points: ['Gestion douanière', 'Logistique de bout en bout', 'Cameroun ↔ monde entier'],
  },
];

export const BRANDS = [
  { name: 'SINOTRUK', cat: 'Camions' }, { name: 'Mercedes-Benz', cat: 'Camions' }, { name: 'Renault Trucks', cat: 'Camions' },
  { name: 'Volvo', cat: 'Camions' }, { name: 'DAF', cat: 'Camions' }, { name: 'Fruehauf', cat: 'Semi-remorques' },
  { name: 'WABCO', cat: 'Pièces' }, { name: 'MAHLE', cat: 'Pièces' }, { name: 'BPW', cat: 'Essieux' },
  { name: 'Ren-Par', cat: 'Pièces' }, { name: 'RAZEL', cat: 'Agrégats' }, { name: 'CFAO Mobility', cat: 'Distributeur' },
  { name: 'SHACMAN', cat: 'Camions' }, { name: 'FAW', cat: 'Camions' },
  { name: 'SHANTUI', cat: 'Engins' }, { name: 'LiuGong', cat: 'Engins' }, { name: 'SDLG', cat: 'Engins' }, { name: 'XCMG', cat: 'Engins' },
];

export const REASONS = [
  { n: '01', t: 'Expertise reconnue', d: "Plus de 30 ans d'expérience de notre fondateur en mécanique lourde et logistique. Des techniciens formés aux standards Mercedes, SINOTRUK et CFAO Mobility." },
  { n: '02', t: 'Transparence totale', d: '1 tonne achetée = 1 tonne livrée. Aucun compromis sur le tonnage, ni sur l’authenticité des pièces.' },
  { n: '03', t: 'Solutions clé en main', d: 'Véhicule neuf, financement Alios Finance, agrégats livrés par nos camions et maintenance : un seul interlocuteur.' },
  { n: '04', t: 'Références solides', d: 'FCC, BCC, LBR et de nombreux chantiers d’envergure au Cameroun nous font confiance.' },
];
