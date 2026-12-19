/**
 * PacifiqueOS — données de démonstration canoniques.
 * Une seule source pour tous les écrans : un identifiant affiché à un endroit
 * doit pointer vers la même entité partout ailleurs.
 */

export const ORG = {
  id: 'PF-237-001',
  name: 'Pacific Fleet SARL',
  city: 'Douala, Cameroun',
  sector: 'Transport & BTP',
  sites: 4,
  vehicles: 139,
};

export const ORGS = [
  { ...ORG, role: 'Operations Director', kpis: [['Flotte', '139'], ['Disponibilité', '92 %'], ['Sites actifs', '4']] },
  { id: 'PF-237-014', name: 'Pacific Fleet Logistique', city: 'Kribi, Cameroun', sector: 'Logistique portuaire', role: 'Lecture seule', sites: 2, vehicles: 38, kpis: [['Flotte', '38'], ['Disponibilité', '88 %'], ['Sites actifs', '2']] },
  { id: 'PF-237-022', name: 'Axe Douala–Yassa (JV)', city: 'Douala, Cameroun', sector: 'Projet BTP', role: 'Approbateur', sites: 1, vehicles: 23, kpis: [['Flotte', '23'], ['Disponibilité', '96 %'], ['Sites actifs', '1']] },
];

export const USER = { name: 'Jean Kamdem', initials: 'JK', role: 'Operations Director', email: 'jean.kamdem@pacificfleet.cm' };

export const PEOPLE = {
  jean: { name: 'Jean Kamdem', role: 'Operations Director' },
  alain: { name: 'Alain Nkoulou', role: 'Maintenance Manager' },
  christelle: { name: 'Christelle Ewane', role: 'Finance Manager' },
  tchinda: { name: 'M. Tchinda', role: 'Technicien senior' },
  marc: { name: 'Marc Ndi', role: 'Conducteur' },
  paul: { name: 'Paul Essomba', role: 'Conducteur' },
  brice: { name: 'Brice Tchoua', role: 'Opérateur pont-bascule' },
  aline: { name: 'Aline Mbarga', role: 'Cheffe de chantier' },
  system: { name: 'PacifiqueOS', role: 'Système' },
} as const;
export type PersonKey = keyof typeof PEOPLE;

export const DEPOT = 'Ngodi Akwa Depot';

export type VehicleStatus = 'active' | 'transit' | 'maintenance' | 'immobilised' | 'idle';
export type Vehicle = {
  id: string; code: string; brand: string; model: string; year: number; vin: string; plate: string;
  mileage: number; hours: number; fuel: number; status: VehicleStatus; site: string; driver: string;
  consumption: number; costKm: number; lng: number; lat: number;
};

export const VEHICLES: Vehicle[] = [
  { id: '452', code: 'Camion #452', brand: 'SINOTRUK', model: 'HOWO T5G 8x4', year: 2024, vin: 'LZZ8CLVB6RB123452', plate: 'LT-2452-CM', mileage: 126850, hours: 8420, fuel: 65, status: 'active', site: DEPOT, driver: 'Marc Ndi', consumption: 41.8, costKm: 612, lng: 9.71, lat: 4.06 },
  { id: '418', code: 'Camion #418', brand: 'SINOTRUK', model: 'HOWO 371 6x4', year: 2023, vin: 'LZZ5ELSD9PN418418', plate: 'LT-998-MN', mileage: 98410, hours: 6105, fuel: 82, status: 'idle', site: DEPOT, driver: 'Paul Essomba', consumption: 39.2, costKm: 548, lng: 9.72, lat: 4.05 },
  { id: '4318', code: 'Camion #4318', brand: 'SINOTRUK', model: 'HOWO 371 6x4', year: 2022, vin: 'LZZ5ELSD3NW431804', plate: 'LT-4318-CM', mileage: 154220, hours: 9940, fuel: 48, status: 'maintenance', site: 'Yassa Quarry', driver: 'Hervé Fotso', consumption: 44.1, costKm: 701, lng: 9.8, lat: 4.0 },
  { id: '227', code: 'Camion #227', brand: 'Mercedes-Benz', model: 'Actros 3341', year: 2021, vin: 'WDB9302031L227227', plate: 'LT-773-GH', mileage: 188600, hours: 11240, fuel: 71, status: 'transit', site: 'Kribi Port', driver: 'Samuel Bilong', consumption: 37.5, costKm: 583, lng: 10.6, lat: 3.6 },
  { id: '310', code: 'Camion #310', brand: 'SINOTRUK', model: 'HOWO T5G 8x4', year: 2024, vin: 'LZZ8CLVB1RB310310', plate: 'LT-556-OP', mileage: 61200, hours: 4010, fuel: 90, status: 'transit', site: 'Yassa Quarry', driver: 'Ibrahim Moussa', consumption: 40.6, costKm: 531, lng: 11.1, lat: 3.9 },
  { id: '144', code: 'Camion #144', brand: 'Shacman', model: 'X3000 6x4', year: 2022, vin: 'LZGJR4V49NX144144', plate: 'LT-331-PQ', mileage: 132870, hours: 8810, fuel: 33, status: 'active', site: 'Bafoussam Depot', driver: 'Roger Tagne', consumption: 42.9, costKm: 640, lng: 10.42, lat: 5.48 },
  { id: '4227', code: 'Camion #4227', brand: 'SINOTRUK', model: 'HOWO 371 6x4', year: 2021, vin: 'LZZ5ELSD7MW422771', plate: 'LT-4227-CM', mileage: 201450, hours: 13020, fuel: 0, status: 'immobilised', site: 'Kribi Port', driver: '—', consumption: 46.3, costKm: 812, lng: 9.91, lat: 2.94 },
  { id: '4156', code: 'Camion #4156', brand: 'Mercedes-Benz', model: 'Actros 2645', year: 2023, vin: 'WDB9634031L415612', plate: 'LT-4156-CM', mileage: 74330, hours: 4870, fuel: 58, status: 'transit', site: 'Bafoussam Depot', driver: 'Didier Abena', consumption: 36.8, costKm: 559, lng: 12.6, lat: 4.3 },
  { id: '509', code: 'Camion #509', brand: 'SINOTRUK', model: 'HOWO T5G 8x4', year: 2025, vin: 'LZZ8CLVB4SB509509', plate: 'LT-509-CM', mileage: 18240, hours: 1190, fuel: 77, status: 'active', site: 'Yassa Quarry', driver: 'Joël Mbida', consumption: 39.9, costKm: 498, lng: 9.81, lat: 4.01 },
  { id: '377', code: 'Camion #377', brand: 'Renault Trucks', model: 'Kerax 440', year: 2020, vin: 'VF622GVA000377377', plate: 'LT-377-CM', mileage: 236100, hours: 14980, fuel: 52, status: 'active', site: 'Garoua Hub', driver: 'Abdou Bello', consumption: 45.2, costKm: 744, lng: 13.4, lat: 9.3 },
];
export const vehicle = (id: string) => VEHICLES.find((v) => v.id === id)!;

export const PART = {
  ref: 'WABCO 4721950',
  slug: 'wabco-4721950',
  oem: '4721950 / WA4721950',
  name: 'Plaquettes de frein WABCO — essieu avant',
  short: 'Plaquettes de frein WABCO',
  brand: 'WABCO (ZF)',
  category: 'Freinage › Plaquettes à disque',
  unitPrice: 85000,
  negotiated: 82500,
  leadTime: '48 h (stock Douala)',
  warranty: '12 mois / 100 000 km',
  compat: ['SINOTRUK HOWO T5G 8x4 (2019–2025)', 'SINOTRUK HOWO 371 6x4', 'Shacman X3000 (essieu avant)', 'MAN TGS 33.400 (adaptateur)'],
  stockByDepot: [
    { depot: DEPOT, qty: 1, reserved: 0, min: 8, bin: 'A-14-03' },
    { depot: 'Yassa Quarry (magasin)', qty: 0, reserved: 0, min: 4, bin: 'Y-02-11' },
    { depot: 'Pacifique Auto — Global Parts Network', qty: 146, reserved: 12, min: 40, bin: 'GPN-DLA-07' },
  ],
  priceHistory: [88000, 87500, 86000, 86500, 85000, 85000, 84000, 85000, 85500, 85000, 84500, 85000],
  alternatives: [
    { ref: 'KNORR-BREMSE SB7031', name: 'Plaquettes Knorr SB7031', price: 79500, stock: 34, fit: 'Compatible (adaptateur)' },
    { ref: 'TEXTAR 29159', name: 'Plaquettes Textar 29159', price: 71000, stock: 12, fit: 'Équivalent aftermarket' },
  ],
};

export const BRAKE_FLUID = { ref: 'BOSCH DOT4-1L', name: 'Liquide de frein DOT4 (1 L)', unitPrice: 6500 };

export const SUPPLIERS = [
  { id: 'gpn', name: 'Pacifique Auto — Global Parts Network', country: 'Cameroun (Douala)', category: 'Pièces OEM poids lourds', score: 96, delivery: 98, quality: 97, price: 91, incidents: 0, contract: 'CTR-2026-014 (accord-cadre)' },
  { id: 'cfao', name: 'CFAO Mobility Cameroun', country: 'Cameroun (Douala)', category: 'Pièces multimarques', score: 88, delivery: 86, quality: 92, price: 84, incidents: 2, contract: '—' },
  { id: 'trucktec', name: 'TruckTec Parts FZE', country: 'Émirats arabes unis (Dubaï)', category: 'Import pièces poids lourds', score: 79, delivery: 71, quality: 88, price: 93, incidents: 3, contract: '—' },
];

export type Quote = { supplier: string; unit: number; eta: string; etaDays: number; warranty: string; freight: number; total: number; score: number; note: string };
export const QUOTES: Quote[] = [
  { supplier: 'gpn', unit: 82500, eta: '48 h', etaDays: 2, warranty: '12 mois', freight: 45000, total: 0, score: 94, note: 'Stock Douala, prix accord-cadre CTR-2026-014' },
  { supplier: 'cfao', unit: 86900, eta: '5 jours', etaDays: 5, warranty: '12 mois', freight: 60000, total: 0, score: 81, note: 'Livraison partielle possible (12 + 12)' },
  { supplier: 'trucktec', unit: 74200, eta: '21 jours', etaDays: 21, warranty: '6 mois', freight: 410000, total: 0, score: 66, note: 'Fret aérien + dédouanement Port de Douala' },
];
export const PO_QTY_PADS = 24;
export const PO_QTY_FLUID = 20;
QUOTES.forEach((q) => { q.total = q.unit * PO_QTY_PADS + BRAKE_FLUID.unitPrice * PO_QTY_FLUID + q.freight; });

export const TVA = 0.1925;

export const IDS = {
  alert: 'ALR-2026-7781',
  wo: 'WO-2026-4421',
  pr: 'PR-2026-0311',
  rfq: 'RFQ-2026-0487',
  po: 'PO #4398',
  poSlug: 'po-4398',
  grn: 'GRN-2026-0912',
  invM: 'INV-2026-00982',
  invA: 'INV-2026-01017',
  mo: 'MO-2026-0884',
  del: 'Livraison #884',
  ticket: 'BP-2026-1218-010',
  epod: 'EPOD-884',
  pay: 'PAY-2026-0457',
};

/** Montants du bon d'intervention WO-2026-4421 (Camion #452). */
export const WO_LINES = [
  { name: PART.short, ref: PART.ref, qty: 2, unit: PART.negotiated },
  { name: BRAKE_FLUID.name, ref: BRAKE_FLUID.ref, qty: 2, unit: BRAKE_FLUID.unitPrice },
];
export const WO_LABOUR = { hours: 3.5, rate: 12000 };

/** Matériaux — commande MO-2026-0884. */
export const MATERIAL = {
  name: 'Gravier concassé 10/20',
  qtyOrdered: 20,
  pricePerT: 14500,
  transportPerT: 4500,
  quarry: 'Yassa Quarry',
  destination: 'Douala Project Site — Bonabéri',
  project: 'Axe Douala – Yassa',
  client: ORG.name,
  window: '18 déc. 2026, 09:00 – 12:00',
};
export const WEIGHING = { gross: 32450, tare: 12300, get net() { return this.gross - this.tare; } };

export const SITES = [
  { id: 'ngodi', name: DEPOT, type: 'Dépôt', lng: 9.71, lat: 4.06 },
  { id: 'yassa', name: 'Yassa Quarry', type: 'Carrière', lng: 9.81, lat: 4.0 },
  { id: 'bonaberi', name: 'Douala Project Site', type: 'Chantier', lng: 9.66, lat: 4.08 },
  { id: 'kribi', name: 'Kribi Port', type: 'Port', lng: 9.91, lat: 2.94 },
  { id: 'baf', name: 'Bafoussam Depot', type: 'Dépôt', lng: 10.42, lat: 5.48 },
  { id: 'garoua', name: 'Garoua Hub', type: 'Dépôt', lng: 13.4, lat: 9.3 },
];

export const CITIES: [string, number, number][] = [
  ['Douala', 9.7, 4.05], ['Yaoundé', 11.52, 3.87], ['Kribi', 9.91, 2.94], ['Bafoussam', 10.42, 5.48], ['Bamenda', 10.16, 5.96],
  ['Ngaoundéré', 13.58, 7.32], ['Garoua', 13.4, 9.3], ['Maroua', 14.32, 10.6], ['Bertoua', 13.68, 4.58], ['Edéa', 10.13, 3.8],
];

export const CAMEROON: [number, number][] = [
  [14.08, 13.08], [14.55, 12.75], [14.88, 12.2], [15.05, 11.6], [15.1, 10.95], [15.45, 10.4], [15.0, 10.05], [14.25, 9.95], [13.95, 9.6],
  [14.35, 9.1], [14.95, 8.6], [15.25, 8.05], [15.55, 7.5], [15.0, 6.9], [14.75, 6.3], [14.55, 5.85], [14.65, 5.1], [15.05, 4.3], [15.25, 3.6],
  [16.1, 2.85], [16.2, 2.2], [16.07, 1.68], [15.2, 2.0], [14.0, 2.15], [13.3, 2.16], [11.35, 2.17], [9.82, 2.25], [9.85, 2.95], [9.7, 3.6],
  [9.7, 4.05], [9.2, 3.98], [8.85, 4.4], [8.55, 4.6], [8.9, 5.05], [9.4, 5.9], [9.85, 6.4], [10.6, 6.95], [11.1, 6.6], [11.6, 7.1], [11.85, 7.1],
  [12.05, 7.6], [12.25, 8.4], [12.75, 8.75], [12.95, 9.4], [13.25, 10.05], [13.6, 10.8], [13.95, 11.2], [14.15, 11.8], [14.2, 12.4],
];
export const CORRIDORS: [number, number][][] = [
  [[9.91, 2.94], [9.7, 4.05], [10.13, 3.8], [11.52, 3.87], [13.68, 4.58]],
  [[9.7, 4.05], [10.42, 5.48], [10.16, 5.96]],
  [[11.52, 3.87], [12.4, 5.6], [13.58, 7.32], [13.4, 9.3], [14.32, 10.6]],
  [[10.42, 5.48], [11.52, 3.87]],
];

/** Autres livraisons du jour (contexte). */
export const DELIVERIES = [
  { id: 'DEL-8891', from: DEPOT, to: 'Yassa Quarry', eta: '10:45', status: 'transit' },
  { id: 'DEL-8892', from: 'Kribi Port', to: 'Bafoussam Depot', eta: '13:30', status: 'transit' },
  { id: 'DEL-8893', from: 'Yassa Quarry', to: 'Site BTP — Yaoundé', eta: '15:10', status: 'late' },
  { id: 'DEL-8894', from: 'Bafoussam Depot', to: 'Ngaoundéré Site', eta: '08:00 (19 déc.)', status: 'planned' },
];

export const FUEL_MONTHS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
export const FUEL_452 = [5820, 6010, 5940, 6230, 6180, 5990, 6120, 6340, 6260, 6080, 6150, 4210];
