/** Stylised Cameroon map: routes draw themselves when the wrapping [data-reveal] scrolls into view. */
const K = 40;
const P = (lon: number, lat: number) => [+((lon - 8) * K).toFixed(1), +((13.5 - lat) * K).toFixed(1)] as const;

const BORDER: [number, number][] = [
  [14.1, 13.05], [14.55, 12.2], [14.95, 11.6], [15.05, 10.9], [15.65, 10.1], [14.2, 9.95], [13.95, 9.6], [15.2, 9.0], [15.55, 7.75],
  [16.1, 7.5], [16.6, 7.6], [16.0, 6.6], [15.45, 5.5], [15.05, 4.4], [15.5, 3.4], [16.05, 2.6], [16.15, 1.95], [15.2, 2.0], [14.0, 2.2],
  [13.2, 2.2], [12.3, 2.3], [11.3, 2.25], [9.85, 2.35], [9.8, 3.1], [9.55, 3.8], [9.72, 4.1], [9.25, 4.0], [8.85, 4.3], [8.55, 4.6],
  [8.6, 5.0], [8.85, 5.8], [9.45, 6.45], [10.25, 6.9], [10.6, 7.05], [11.1, 6.45], [11.65, 6.85], [11.9, 7.4], [12.2, 8.3], [12.8, 8.75],
  [13.2, 9.55], [13.3, 10.2], [13.6, 10.95], [14.2, 11.6], [14.05, 12.4],
];
const D = 'M' + BORDER.map(([a, b]) => P(a, b).join(' ')).join(' L') + ' Z';

const CITIES: Record<string, [number, number]> = {
  Douala: [9.7, 4.05], Yaoundé: [11.52, 3.87], Kribi: [9.91, 2.94], Bafoussam: [10.42, 5.48],
  Bertoua: [13.68, 4.58], Ngaoundéré: [13.58, 7.32], Garoua: [13.4, 9.3],
};
const ROUTES: [string, string][] = [['Douala', 'Yaoundé'], ['Douala', 'Kribi'], ['Douala', 'Bafoussam'], ['Yaoundé', 'Bertoua'], ['Yaoundé', 'Ngaoundéré'], ['Ngaoundéré', 'Garoua']];

export function NetworkMap() {
  const [hx, hy] = P(9.7, 4.05);
  const [yx, yy] = P(9.86, 3.94);
  return (
    <svg viewBox="-50 60 420 400" className="h-full w-full" role="img" aria-label="Carte : siège de Ngodi Akwa et dépôt de Yassa à Douala, axes de livraison au Cameroun">
      <defs>
        <radialGradient id="land" cx="30%" cy="85%" r="90%">
          <stop offset="0" stopColor="#16306E" />
          <stop offset="1" stopColor="#0B1838" />
        </radialGradient>
      </defs>
      <path d={D} fill="url(#land)" stroke="rgba(255,255,255,.22)" strokeWidth="1" />
      {ROUTES.map(([a, b], i) => {
        const [x1, y1] = P(...CITIES[a]);
        const [x2, y2] = P(...CITIES[b]);
        const mx = (x1 + x2) / 2 + (y2 - y1) * 0.12, my = (y1 + y2) / 2 - (x2 - x1) * 0.12;
        return (
          <path key={i} d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} fill="none" stroke="#5B8CFF" strokeWidth="1.4" strokeLinecap="round"
            pathLength={1} className="map-route" style={{ ['--d' as string]: `${300 + i * 180}ms` }} />
        );
      })}
      {Object.entries(CITIES).filter(([n]) => n !== 'Douala').map(([n, c]) => {
        const [x, y] = P(...c);
        return (
          <g key={n} className="map-city">
            <circle cx={x} cy={y} r="2.4" fill="#fff" />
            <text x={x + 6} y={y + 3} fontSize="9" fill="rgba(255,255,255,.65)" fontFamily="Inter">{n}</text>
          </g>
        );
      })}
      {/* HQ + depot */}
      {[[hx, hy, 'Siège Ngodi Akwa', -8, -12], [yx, yy, 'Dépôt Yassa', -8, 18]].map(([x, y, l, dx, dy]) => (
        <g key={l as string}>
          <circle cx={x as number} cy={y as number} r="6" fill="#D91A2A" className="pulse-ring" />
          <circle cx={x as number} cy={y as number} r="4" fill="#D91A2A" stroke="#fff" strokeWidth="1.2" />
          <text x={(x as number) + (dx as number)} y={(y as number) + (dy as number)} fontSize="10" fontWeight="600" fill="#fff" fontFamily="Inter" textAnchor={(dx as number) < 0 ? 'end' : 'start'}>{l}</text>
        </g>
      ))}
    </svg>
  );
}
