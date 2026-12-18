import { Activity, BarChart3, Bell, Boxes, Building2, ClipboardCheck, Code2, FileText, Fuel, Gauge, HardHat, KeyRound, LayoutGrid, LifeBuoy, Map, Package, Plug, Receipt, ScrollText, Search, Settings, ShieldCheck, ShoppingCart, Truck, Users, Wallet, Wrench, Workflow } from 'lucide-react';

export type NavLink = { label: string; href: string; icon: React.ElementType; built?: boolean };
export type NavSection = { title: string; items: NavLink[] };

const mod = (slug: string) => `/os/module/${slug}/`;

export const OS_NAV: NavSection[] = [
  { title: 'Pilotage', items: [
    { label: 'Command Center', href: '/os/command-center/', icon: LayoutGrid, built: true },
    { label: 'Alert Center', href: '/os/alerts/', icon: Bell, built: true },
    { label: 'Approbations', href: '/os/procurement/approvals/', icon: ClipboardCheck, built: true },
    { label: 'Workflows', href: '/os/workflows/', icon: Workflow, built: true },
  ] },
  { title: 'Flotte & mobilité', items: [
    { label: 'Flotte', href: '/os/fleet/', icon: Truck, built: true },
    { label: 'Live Telemetry', href: mod('live-telemetry'), icon: Activity },
    { label: 'Coût / TCO', href: mod('tco'), icon: Gauge },
    { label: 'Fuel Intelligence', href: mod('fuel-intelligence'), icon: Fuel },
  ] },
  { title: 'GeoAggregates', items: [
    { label: 'Opérations matériaux', href: '/os/geoaggregates/', icon: HardHat, built: true },
    { label: 'Dispatch', href: '/os/geoaggregates/dispatch/', icon: Map, built: true },
    { label: 'Pont-bascule', href: '/os/geoaggregates/weighbridge/', icon: Gauge, built: true },
  ] },
  { title: 'Pièces & maintenance', items: [
    { label: 'Global Parts Network', href: '/os/parts/', icon: Search, built: true },
    { label: 'Stock', href: '/os/inventory/', icon: Boxes, built: true },
    { label: 'Maintenance', href: '/os/maintenance/', icon: Wrench, built: true },
  ] },
  { title: 'Achats', items: [
    { label: 'Procurement', href: '/os/procurement/', icon: ShoppingCart, built: true },
    { label: 'Fournisseurs', href: mod('suppliers'), icon: Package },
    { label: 'Contrats', href: mod('contracts'), icon: ScrollText },
  ] },
  { title: 'Finance', items: [
    { label: 'Finance', href: '/os/finance/', icon: Wallet, built: true },
    { label: 'Fleet Finance', href: mod('fleet-finance'), icon: Receipt },
  ] },
  { title: 'Données', items: [
    { label: 'Rapports', href: '/os/reports/', icon: BarChart3, built: true },
    { label: 'Documents', href: mod('documents'), icon: FileText },
    { label: 'Support', href: mod('support'), icon: LifeBuoy },
  ] },
  { title: 'Administration', items: [
    { label: 'Journal d’audit', href: '/os/settings/audit-log/', icon: ScrollText, built: true },
    { label: 'Organisation', href: mod('organisation'), icon: Building2 },
    { label: 'Utilisateurs & rôles', href: mod('users'), icon: Users },
    { label: 'Sécurité', href: mod('security'), icon: ShieldCheck },
    { label: 'Intégrations', href: mod('integrations'), icon: Plug },
    { label: 'API / Developers', href: mod('developers'), icon: Code2 },
    { label: 'Paramètres', href: mod('settings'), icon: Settings },
  ] },
];

/** Modules prévus après le vertical slice : description et liens vers les modules déjà connectés. */
export const MODULES: Record<string, { title: string; group: string; what: string[]; links: [string, string][] }> = {
  'live-telemetry': { title: 'Live Telemetry', group: 'Flotte & mobilité', what: ['Position, vitesse, carburant, température moteur', 'Alertes CAN/J1939 en temps réel', 'Rejeu de trajets'], links: [['Camion #452', '/os/fleet/452/'], ['Livraison #884', '/os/geoaggregates/deliveries/884/']] },
  tco: { title: 'Coût / TCO', group: 'Flotte & mobilité', what: ['Acquisition, carburant, entretien, pièces, pneus', 'Coût par km, par heure, par tonne', 'Comparaison à la moyenne flotte'], links: [['Rapport incident #452', '/os/reports/maintenance-452/']] },
  'fuel-intelligence': { title: 'Fuel Intelligence', group: 'Flotte & mobilité', what: ['Consommation par véhicule, conducteur, trajet', 'Détection d’anomalies (siphonnage, ralenti)', 'Coût carburant / km'], links: [['Camion #452', '/os/fleet/452/']] },
  suppliers: { title: 'Fournisseurs', group: 'Achats', what: ['Fiches fournisseurs et scorecards', 'Performance délai / qualité / prix', 'Historique des commandes et incidents'], links: [['RFQ-2026-0487', '/os/procurement/rfq/rfq-2026-0487/']] },
  contracts: { title: 'Contrats', group: 'Achats', what: ['Contrats fournisseurs et clients', 'Renouvellements et SLA', 'Documents signés'], links: [['PO #4398 (accord-cadre CTR-2026-014)', '/os/procurement/orders/po-4398/']] },
  'fleet-finance': { title: 'Fleet Finance', group: 'Finance', what: ['Simulation : prix, apport, durée, mensualité', 'Demande de financement (Alios Finance)', 'Suivi des encours par véhicule'], links: [['Finance', '/os/finance/']] },
  documents: { title: 'Document Center', group: 'Données', what: ['Contrats, factures, PO, RFQ, e-POD, rapports', 'Recherche plein texte et métadonnées', 'Rétention et versions'], links: [['e-POD #884', '/os/geoaggregates/epod/884/'], ['Facture INV-2026-00982', '/os/finance/invoices/inv-2026-00982/']] },
  support: { title: 'Support Center', group: 'Données', what: ['Tickets vers Pacifique Auto', 'Suivi SLA et pièces jointes', 'Chat atelier'], links: [['WO-2026-4421', '/os/maintenance/work-orders/wo-2026-4421/']] },
  organisation: { title: 'Organisation', group: 'Administration', what: ['Sites, départements, centres de coûts', 'Équipes et hiérarchie d’approbation'], links: [['Journal d’audit', '/os/settings/audit-log/']] },
  users: { title: 'Utilisateurs & rôles', group: 'Administration', what: ['11 rôles : Super Admin → Driver, Technician, Executive', 'Invitations et matrice de permissions', 'Chaque rôle ne voit que ce qui lui est nécessaire'], links: [['Approbations', '/os/procurement/approvals/']] },
  security: { title: 'Sécurité', group: 'Administration', what: ['Sessions, appareils, MFA', 'Politique de mots de passe et SSO', 'Alertes de connexion'], links: [['Journal d’audit', '/os/settings/audit-log/']] },
  integrations: { title: 'Intégrations', group: 'Administration', what: ['GPS / télématique, ERP, comptabilité', 'Paiement, email, SMS', 'Connecteurs fournisseurs'], links: [['Command Center', '/os/command-center/']] },
  developers: { title: 'API / Developers', group: 'Administration', what: ['Clés API et environnements', 'Webhooks (alert.created, po.approved, epod.signed…)', 'Documentation API'], links: [['Journal d’audit', '/os/settings/audit-log/']] },
  settings: { title: 'Paramètres', group: 'Administration', what: ['Préférences, langue, unités', 'Seuils d’alerte et d’approbation'], links: [['Approbations', '/os/procurement/approvals/']] },
};
