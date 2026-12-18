import { IDS, PART, SUPPLIERS, VEHICLES } from './data';

export type Hit = { type: string; label: string; sub: string; href: string; keys: string };
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[#\-_/.,:]/g, ' ').replace(/\s+/g, ' ').trim();

export const INDEX: Hit[] = [
  ...VEHICLES.map((v) => ({ type: 'Véhicule', label: `${v.code} — ${v.brand} ${v.model}`, sub: `VIN ${v.vin} · ${v.site} · ${v.driver}`, href: v.id === '452' ? '/os/fleet/452/' : '/os/fleet/', keys: `camion truck vehicule ${v.id} ${v.code} ${v.vin} ${v.plate} ${v.brand} ${v.model} ${v.driver}` })),
  { type: 'Pièce', label: `${PART.ref} — ${PART.short}`, sub: `${PART.category} · OEM ${PART.oem}`, href: '/os/parts/wabco-4721950/', keys: `wabco 4721950 plaquettes frein brake pads ${PART.oem}` },
  { type: 'Pièce', label: 'KNORR-BREMSE SB7031 — Plaquettes (alternative)', sub: 'Compatible WABCO 4721950 avec adaptateur', href: '/os/parts/wabco-4721950/', keys: 'knorr sb7031 plaquettes frein alternative' },
  { type: 'Pièce', label: 'BOSCH DOT4-1L — Liquide de frein', sub: 'Consommable · Ngodi Akwa Depot', href: '/os/inventory/', keys: 'bosch dot4 liquide frein brake fluid' },
  { type: 'Personne', label: 'Jean Kamdem', sub: 'Operations Director · Pacific Fleet SARL', href: '/os/settings/audit-log/', keys: 'jean kamdem operations director utilisateur' },
  { type: 'Personne', label: 'Marc Ndi', sub: 'Conducteur · Camion #452', href: '/os/fleet/452/', keys: 'marc ndi conducteur driver' },
  { type: 'Personne', label: 'Paul Essomba', sub: 'Conducteur · Camion #418 · Livraison #884', href: '/os/geoaggregates/deliveries/884/', keys: 'paul essomba conducteur driver' },
  { type: 'Personne', label: 'M. Tchinda', sub: 'Technicien senior · WO-2026-4421', href: '/os/maintenance/work-orders/wo-2026-4421/', keys: 'tchinda technicien technician' },
  ...SUPPLIERS.map((s) => ({ type: 'Fournisseur', label: s.name, sub: `${s.country} · score ${s.score}/100`, href: '/os/procurement/rfq/rfq-2026-0487/', keys: `fournisseur supplier ${s.name}` })),
  { type: 'Commande', label: `${IDS.po} — Plaquettes WABCO (24) + DOT4`, sub: 'Bon de commande · Pacifique Auto GPN', href: '/os/procurement/orders/po-4398/', keys: 'po 4398 purchase order bon de commande' },
  { type: 'Commande', label: `${IDS.pr} — Demande d’achat freinage`, sub: 'Maintenance · WO-2026-4421', href: '/os/procurement/requests/pr-2026-0311/', keys: 'pr 2026 0311 purchase request demande achat' },
  { type: 'Commande', label: `${IDS.rfq} — Appel d’offres plaquettes`, sub: '3 fournisseurs consultés', href: '/os/procurement/rfq/rfq-2026-0487/', keys: 'rfq 2026 0487 appel offres quotation' },
  { type: 'Commande', label: `${IDS.mo} — 20 t gravier 10/20`, sub: 'Commande de matériaux · Douala Project Site', href: '/os/geoaggregates/orders/mo-2026-0884/', keys: 'mo 2026 0884 material order commande materiaux agregats aggregate gravier' },
  { type: 'Livraison', label: 'Livraison d’agrégats #884', sub: 'Yassa Quarry → Douala Project Site · Camion #418', href: '/os/geoaggregates/deliveries/884/', keys: 'aggregate delivery livraison agregats 884 del' },
  { type: 'Intervention', label: `${IDS.wo} — Freinage Camion #452`, sub: 'Bon d’intervention · Ngodi Akwa Depot', href: '/os/maintenance/work-orders/wo-2026-4421/', keys: 'wo 2026 4421 work order bon intervention freinage' },
  { type: 'Facture', label: `${IDS.invM} — Maintenance Camion #452`, sub: 'Pacifique Auto → Pacific Fleet SARL', href: '/os/finance/invoices/inv-2026-00982/', keys: 'inv 2026 00982 invoice facture maintenance' },
  { type: 'Facture', label: `${IDS.invA} — Agrégats livraison #884`, sub: 'GeoAggregates → Pacific Fleet SARL', href: '/os/finance/invoices/inv-2026-01017/', keys: 'inv 2026 01017 invoice facture agregats' },
  { type: 'Document', label: `Ticket de pesée ${IDS.ticket}`, sub: 'Pont-bascule Yassa Quarry', href: '/os/geoaggregates/weighbridge/', keys: 'bp ticket pesee weighbridge document' },
  { type: 'Document', label: 'e-POD #884 — Preuve de livraison', sub: 'Signature, photo, GPS, empreinte SHA-256', href: '/os/geoaggregates/epod/884/', keys: 'epod pod preuve livraison proof delivery document' },
  { type: 'Contrat', label: 'CTR-2026-014 — Accord-cadre pièces', sub: 'Pacifique Auto GPN · échéance 31 déc. 2027', href: '/os/procurement/rfq/rfq-2026-0487/', keys: 'ctr 2026 014 contrat contract accord cadre' },
  { type: 'Site', label: 'Yassa Quarry', sub: 'Carrière · pont-bascule 80 t', href: '/os/geoaggregates/', keys: 'yassa quarry carriere site' },
  { type: 'Site', label: 'Douala Project Site — Bonabéri', sub: 'Chantier · projet Axe Douala – Yassa', href: '/os/reports/project-douala-yassa/', keys: 'douala project site chantier bonaberi axe' },
  { type: 'Site', label: 'Ngodi Akwa Depot', sub: 'Dépôt & atelier · Douala', href: '/os/inventory/', keys: 'ngodi akwa depot depot atelier' },
];
INDEX.forEach((h) => { h.keys = norm(`${h.label} ${h.sub} ${h.keys}`); });

export function search(q: string): Hit[] {
  const n = norm(q);
  if (!n) return [];
  const toks = n.split(' ').filter((t) => !['de', 'la', 'le', 'du', 'des'].includes(t));
  return INDEX.map((h) => ({ h, s: toks.reduce((t, k) => t + (h.keys.includes(k) ? (h.keys.includes(` ${k} `) ? 2 : 1) : -3), 0) }))
    .filter((x) => x.s > 0).sort((a, b) => b.s - a.s).map((x) => x.h).slice(0, 12);
}
