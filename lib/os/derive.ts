/** Vues dérivées de l'état du scénario : alertes, KPI, stocks, statuts. */
import { A, M } from './scenario';
import { IDS, PART, PO_QTY_FLUID, PO_QTY_PADS, QUOTES, SUPPLIERS, TVA, WO_LABOUR, WO_LINES, MATERIAL, WEIGHING } from './data';

export type Sev = 'critical' | 'high' | 'medium' | 'info';
export type Alert = {
  id: string; sev: Sev; title: string; sub: string; module: string; minsAgo: number;
  href: string; cta: string; status: string; chain?: { label: string; href: string; done: boolean }[];
};

type S = { m: number; a: number };

export function alerts(s: S): Alert[] {
  const out: Alert[] = [];
  if (s.m < M.DONE) out.push({
    id: IDS.alert, sev: 'critical', module: 'Flotte', minsAgo: 24,
    title: 'Camion #452 — Avarie freinage',
    sub: 'Code C1202 · pression circuit 2 à 5,6 bar · Ngodi Akwa Depot',
    status: s.m === M.ALERT ? 'Nouvelle' : s.m < M.PR ? 'Prise en charge' : s.m < M.ISSUED ? 'En attente pièces' : 'Intervention en cours',
    href: s.m === M.ALERT ? '/os/alerts/' : nextM(s.m).href, cta: s.m === M.ALERT ? 'Prendre en charge' : nextM(s.m).label,
    chain: [
      { label: 'Ouvrir le véhicule', href: '/os/fleet/452/', done: s.m >= M.ACK },
      { label: 'Diagnostic', href: '/os/fleet/452/diagnostics/', done: s.m >= M.DIAG },
      { label: 'Trouver la pièce', href: '/os/parts/wabco-4721950/', done: s.m >= M.PR },
      { label: 'Demande d’achat', href: '/os/procurement/requests/pr-2026-0311/', done: s.m >= M.PR_OK },
      { label: 'Appel d’offres', href: '/os/procurement/rfq/rfq-2026-0487/', done: s.m >= M.AWARDED },
      { label: 'Commande', href: '/os/procurement/orders/po-4398/', done: s.m >= M.PO_OK },
      { label: 'Intervention', href: '/os/maintenance/work-orders/wo-2026-4421/', done: s.m >= M.DONE },
      { label: 'Clôture', href: '/os/reports/maintenance-452/', done: s.m >= M.REPORT },
    ],
  });
  if (s.m === M.PR) out.push({ id: 'APR-PR-0311', sev: 'high', module: 'Approbations', minsAgo: 2, title: `${IDS.pr} — Approbation requise`, sub: `Maintenance · ${fmt(prAmount())} · demandeur Jean Kamdem`, status: 'En attente', href: '/os/procurement/approvals/', cta: 'Examiner' });
  if (s.m === M.AWARDED) out.push({ id: 'APR-PO-4398', sev: 'high', module: 'Approbations', minsAgo: 3, title: `${IDS.po} — Approbation requise`, sub: `Fournisseur : Pacifique Auto GPN · ${fmt(poTotal())}`, status: 'En attente', href: '/os/procurement/approvals/', cta: 'Examiner la PO' });
  if (s.m < M.RECEIVED) out.push({ id: 'STK-WABCO', sev: 'medium', module: 'Stock', minsAgo: 180, title: 'WABCO 4721950 — stock sous le seuil', sub: `Ngodi Akwa Depot · 1 en stock, seuil 8${s.m >= M.DIAG ? ' · 2 requises par WO-2026-4421' : ''}`, status: s.m >= M.PO_OK ? 'Réassort commandé' : 'Ouverte', href: '/os/parts/wabco-4721950/', cta: 'Voir la pièce' });
  if (s.a === A.ORDER) out.push({ id: 'DEL-884', sev: 'high', module: 'GeoAggregates', minsAgo: 70, title: 'Livraison d’agrégats #884 — Retardée', sub: 'Camion #452 affecté mais en alerte freinage · fenêtre 09:00–12:00', status: 'À réaffecter', href: '/os/geoaggregates/dispatch/', cta: 'Replanifier' });
  if (s.a === A.DELIVERED) out.push({ id: 'EPOD-884', sev: 'high', module: 'GeoAggregates', minsAgo: 1, title: 'Livraison #884 — e-POD à signer', sub: 'Camion #418 sur Douala Project Site · 20 150 kg', status: 'En attente', href: '/os/geoaggregates/epod/884/', cta: 'Signer l’e-POD' });
  if (s.a === A.INVOICED) out.push({ id: 'INV-01017', sev: 'medium', module: 'Finance', minsAgo: 4, title: `Facture ${IDS.invA} — paiement attendu`, sub: `${fmt(invA().ttc)} · échéance 17 janv. 2027`, status: 'Émise', href: '/os/finance/invoices/inv-2026-01017/', cta: 'Voir la facture' });
  out.push(
    { id: 'PM-4318', sev: 'medium', module: 'Maintenance', minsAgo: 300, title: 'Camion #4318 — entretien préventif dans 500 km', sub: 'Vidange + filtres · Yassa Quarry', status: 'Planifiée', href: '/os/maintenance/', cta: 'Planifier' },
    { id: 'IMM-4227', sev: 'high', module: 'Flotte', minsAgo: 1440, title: 'Camion #4227 — immobilisé depuis 3 jours', sub: 'Turbo moteur · Kribi Port · coût d’immobilisation 185 000 FCFA/j', status: 'Ouverte', href: '/os/fleet/', cta: 'Voir la flotte' },
    { id: 'FIN-BATCH', sev: 'info', module: 'Finance', minsAgo: 200, title: 'Batch de factures — exposition trésorerie', sub: '12 factures à échéance < 7 jours · 62 400 000 FCFA', status: 'À examiner', href: '/os/finance/', cta: 'Examiner' },
  );
  return out;
}

export function nextM(m: number): { label: string; href: string } {
  switch (m) {
    case M.ALERT: return { label: 'Prendre en charge l’alerte', href: '/os/alerts/' };
    case M.ACK: return { label: 'Lancer le diagnostic', href: '/os/fleet/452/diagnostics/' };
    case M.DIAG: return { label: 'Commander la pièce', href: '/os/parts/wabco-4721950/' };
    case M.PR: return { label: 'Approuver la demande', href: '/os/procurement/approvals/' };
    case M.PR_OK: return { label: 'Lancer l’appel d’offres', href: '/os/procurement/rfq/rfq-2026-0487/' };
    case M.RFQ: return { label: 'Comparer les offres', href: '/os/procurement/rfq/rfq-2026-0487/' };
    case M.QUOTES: return { label: 'Attribuer l’offre', href: '/os/procurement/rfq/rfq-2026-0487/' };
    case M.AWARDED: return { label: 'Approuver la PO', href: '/os/procurement/approvals/' };
    case M.PO_OK: return { label: 'Réceptionner la commande', href: '/os/inventory/' };
    case M.RECEIVED: return { label: 'Sortir les pièces', href: '/os/maintenance/work-orders/wo-2026-4421/' };
    case M.ISSUED: return { label: 'Clôturer l’intervention', href: '/os/maintenance/work-orders/wo-2026-4421/' };
    case M.DONE: return { label: 'Émettre la facture', href: '/os/finance/invoices/inv-2026-00982/' };
    case M.INVOICED: return { label: 'Publier le rapport', href: '/os/reports/maintenance-452/' };
    default: return { label: 'Voir le rapport', href: '/os/reports/maintenance-452/' };
  }
}
export function nextA(a: number): { label: string; href: string } {
  switch (a) {
    case A.ORDER: return { label: 'Réaffecter et dispatcher', href: '/os/geoaggregates/dispatch/' };
    case A.DISPATCHED: return { label: 'Valider la pesée', href: '/os/geoaggregates/weighbridge/' };
    case A.WEIGHED: return { label: 'Démarrer le trajet', href: '/os/geoaggregates/deliveries/884/' };
    case A.TRANSIT: return { label: 'Suivre la livraison', href: '/os/geoaggregates/deliveries/884/' };
    case A.DELIVERED: return { label: 'Signer l’e-POD', href: '/os/geoaggregates/epod/884/' };
    case A.EPOD: return { label: 'Émettre la facture', href: '/os/finance/invoices/inv-2026-01017/' };
    case A.INVOICED: return { label: 'Rapprocher le paiement', href: '/os/finance/payments/' };
    case A.PAID: return { label: 'Mettre à jour le rapport', href: '/os/reports/project-douala-yassa/' };
    default: return { label: 'Voir le rapport projet', href: '/os/reports/project-douala-yassa/' };
  }
}

const fmt = (n: number) => new Intl.NumberFormat('fr-FR').format(Math.round(n)).replace(/\u202f|\u00a0/g, ' ') + ' FCFA';

export const prAmount = () => PART.unitPrice * PO_QTY_PADS + 6500 * PO_QTY_FLUID;
export const winnerQuote = (w: string | null) => QUOTES.find((q) => q.supplier === (w ?? 'gpn'))!;
export const supplier = (id: string) => SUPPLIERS.find((x) => x.id === id)!;
export const poTotal = (w: string | null = 'gpn') => winnerQuote(w).total;

export function woCost() {
  const parts = WO_LINES.reduce((t, l) => t + l.qty * l.unit, 0);
  const labour = WO_LABOUR.hours * WO_LABOUR.rate;
  return { parts, labour, total: parts + labour };
}
export function invM() {
  const { parts, labour, total } = woCost();
  const tva = Math.round(total * TVA);
  return { parts, labour, ht: total, tva, ttc: total + tva };
}
export function invA() {
  const t = WEIGHING.net / 1000;
  const material = Math.round(t * MATERIAL.pricePerT);
  const transport = Math.round(t * MATERIAL.transportPerT);
  const ht = material + transport;
  const tva = Math.round(ht * TVA);
  return { t, material, transport, ht, tva, ttc: ht + tva };
}

/** Stock WABCO au dépôt de Ngodi Akwa. */
export function wabcoStock(m: number) {
  const qty = m >= M.ISSUED ? 23 : m >= M.RECEIVED ? 25 : 1;
  const reserved = m >= M.RECEIVED && m < M.ISSUED ? 2 : 0;
  return { qty, reserved, available: qty - reserved, min: 8, onOrder: m >= M.PO_OK && m < M.RECEIVED ? PO_QTY_PADS : 0 };
}

export type WoStatus = 'OPEN' | 'WAITING PARTS' | 'IN PROGRESS' | 'COMPLETED';
export function woStatus(m: number): WoStatus | null {
  if (m < M.DIAG) return null;
  if (m < M.RECEIVED) return m >= M.PR ? 'WAITING PARTS' : 'OPEN';
  if (m < M.DONE) return m >= M.ISSUED ? 'IN PROGRESS' : 'WAITING PARTS';
  return 'COMPLETED';
}

export function deliveryStatus(a: number, p: number) {
  if (a <= A.ORDER) return 'PLANNED';
  if (a < A.TRANSIT) return 'DISPATCHED';
  if (a === A.TRANSIT) return p > 0.82 ? 'ARRIVING' : 'IN TRANSIT';
  return 'DELIVERED';
}

export function kpis(s: S) {
  const down = s.m >= M.ACK && s.m < M.DONE;
  const avail = 128 - (down ? 1 : 0);
  const open = alerts(s).length + 5;
  const approvals = (s.m === M.PR ? 1 : 0) + (s.m === M.AWARDED ? 1 : 0) + 6;
  return {
    availability: Math.round((avail / 139) * 1000) / 10, avail,
    openAlerts: open, critical: alerts(s).filter((x) => x.sev === 'critical').length + 2,
    deliveries: 28, deliveriesLive: 17 + (s.a === A.TRANSIT ? 1 : 0),
    approvals, maintenanceDue: 9 + (s.m >= M.DIAG && s.m < M.DONE ? 1 : 0),
  };
}
