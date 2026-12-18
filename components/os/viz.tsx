'use client';
import { cn } from '@/lib/cn';
import { CAMEROON, CITIES, CORRIDORS, VEHICLES } from '@/lib/os/data';

export function Sparkline({ data, color = '#1A56C4', h = 28 }: { data: number[]; color?: string; h?: number }) {
  const w = 120; const min = Math.min(...data); const max = Math.max(...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - 2 - ((v - min) / (max - min || 1)) * (h - 4)}`).join(' ');
  return <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-7 w-full" aria-hidden><polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" vectorEffect="non-scaling-stroke" /></svg>;
}

export function LineChart({ data, labels, unit = '', color = '#1A56C4', h = 180, avg }: { data: number[]; labels: string[]; unit?: string; color?: string; h?: number; avg?: number }) {
  const w = 600; const pad = { l: 44, r: 10, t: 10, b: 24 };
  const max = Math.ceil(Math.max(...data, avg ?? 0) * 1.15 / 1000) * 1000; const min = 0;
  const x = (i: number) => pad.l + (i / (data.length - 1)) * (w - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - (v - min) / (max - min)) * (h - pad.t - pad.b);
  const d = data.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join('');
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((k) => min + k * (max - min));
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="Graphique">
      {ticks.map((t) => <g key={t}><line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} stroke="#EEF1F6" /><text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize="10" fill="#8A96AE">{new Intl.NumberFormat('fr-FR').format(t)}{unit}</text></g>)}
      {labels.map((l, i) => <text key={l} x={x(i)} y={h - 6} textAnchor="middle" fontSize="10" fill="#8A96AE">{l}</text>)}
      {avg !== undefined && <><line x1={pad.l} x2={w - pad.r} y1={y(avg)} y2={y(avg)} stroke="#D91A2A" strokeDasharray="4 4" /><text x={w - pad.r} y={y(avg) - 5} textAnchor="end" fontSize="10" fill="#D91A2A">Moyenne flotte</text></>}
      <path d={`${d}L${x(data.length - 1)},${y(0)}L${x(0)},${y(0)}Z`} fill={color} opacity=".07" />
      <path d={d} fill="none" stroke={color} strokeWidth="2" />
      {data.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="2.5" fill="#fff" stroke={color} strokeWidth="1.5" />)}
    </svg>
  );
}

export function Bars({ items, unit = '', max }: { items: { label: string; value: number; tone?: string }[]; unit?: string; max?: number }) {
  const m = max ?? Math.max(...items.map((i) => i.value));
  return (
    <ul className="space-y-3">
      {items.map((it) => (
        <li key={it.label}>
          <div className="mb-1 flex justify-between text-[12.5px]"><span className="text-[#09183A]">{it.label}</span><span className="font-semibold tabular-nums text-[#09183A]">{new Intl.NumberFormat('fr-FR').format(it.value).replace(/\u202f/g, ' ')}{unit}</span></div>
          <div className="h-2 rounded-full bg-[#EEF1F6]"><div className="h-2 rounded-full transition-[width] duration-700" style={{ width: `${(it.value / m) * 100}%`, background: it.tone ?? '#1A56C4' }} /></div>
        </li>
      ))}
    </ul>
  );
}

export function Donut({ parts, size = 132, label, sub }: { parts: { value: number; color: string; label: string }[]; size?: number; label: string; sub?: string }) {
  const total = parts.reduce((t, p) => t + p.value, 0); const r = 52; const c = 2 * Math.PI * r; let acc = 0;
  return (
    <div className="flex items-center gap-5">
      <svg width={size} height={size} viewBox="0 0 132 132" className="shrink-0 -rotate-90">
        <circle cx="66" cy="66" r={r} fill="none" stroke="#EEF1F6" strokeWidth="14" />
        {parts.map((p) => { const len = (p.value / total) * c; const el = <circle key={p.label} cx="66" cy="66" r={r} fill="none" stroke={p.color} strokeWidth="14" strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-acc} />; acc += len; return el; })}
        <g className="rotate-90" style={{ transformOrigin: '66px 66px' }}><text x="66" y="64" textAnchor="middle" fontSize="18" fontWeight="700" fill="#09183A">{label}</text>{sub && <text x="66" y="80" textAnchor="middle" fontSize="9.5" fill="#5E6B86">{sub}</text>}</g>
      </svg>
      <ul className="min-w-0 space-y-1.5 text-[12.5px]">
        {parts.map((p) => <li key={p.label} className="flex items-center gap-2"><span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: p.color }} /><span className="truncate text-[#5E6B86]">{p.label}</span><b className="ml-auto pl-3 tabular-nums text-[#09183A]">{Math.round((p.value / total) * 100)} %</b></li>)}
      </ul>
    </div>
  );
}

/* ---------- Carte opérationnelle Cameroun (SVG, sans tuiles externes) ---------- */
const BB = { minX: 8.3, maxX: 16.4, minY: 1.5, maxY: 13.2 };
const W = 520; const H = 640;
export const proj = (lng: number, lat: number): [number, number] => [((lng - BB.minX) / (BB.maxX - BB.minX)) * W, ((BB.maxY - lat) / (BB.maxY - BB.minY)) * H];

export function OpsMap({ incident = true, highlight452 = true, className, compact }: { incident?: boolean; highlight452?: boolean; className?: string; compact?: boolean }) {
  const outline = CAMEROON.map(([a, b]) => proj(a, b).join(',')).join(' ');
  return (
    <svg viewBox={compact ? '0 260 520 380' : `0 0 ${W} ${H}`} className={cn('h-full w-full', className)} role="img" aria-label="Carte opérationnelle du Cameroun">
      <defs>
        <radialGradient id="glow" cx="20%" cy="75%" r="60%"><stop offset="0" stopColor="#D91A2A" stopOpacity=".18" /><stop offset="1" stopColor="#D91A2A" stopOpacity="0" /></radialGradient>
        <pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="#fff" strokeOpacity=".04" /></pattern>
      </defs>
      <rect x="0" y="0" width={W} height={H} fill="url(#grid)" />
      <rect x="0" y="0" width={W} height={H} fill="url(#glow)" />
      <polygon points={outline} fill="#0F2150" stroke="#2F4C8F" strokeWidth="1.2" />
      {CORRIDORS.map((c, i) => <polyline key={i} points={c.map(([a, b]) => proj(a, b).join(',')).join(' ')} fill="none" stroke="#3B8BFF" strokeWidth="2" strokeOpacity=".75" strokeLinejoin="round" />)}
      <polyline points={[[9.7, 4.05], [9.91, 2.94]].map(([a, b]) => proj(a, b).join(',')).join(' ')} fill="none" stroke="#7FB5FF" strokeWidth="2" strokeDasharray="5 5" className="dash-flow" />
      {CITIES.map(([n, a, b]) => { const [x, y] = proj(a, b); return <g key={n}><circle cx={x} cy={y} r="3.5" fill="#22C55E" /><text x={x + 7} y={y - 6} fontSize="11" fontWeight="600" fill="#fff">{n}</text></g>; })}
      {VEHICLES.filter((v) => v.status === 'transit').map((v) => { const [x, y] = proj(v.lng, v.lat); return <g key={v.id}><circle cx={x} cy={y} r="9" fill="#3B8BFF" opacity=".25" className="pulse-ring" /><circle cx={x} cy={y} r="4" fill="#7FB5FF" stroke="#0B1838" strokeWidth="1.5" /></g>; })}
      {incident && highlight452 && (() => { const [x, y] = proj(9.71, 4.06); return <g><circle cx={x} cy={y} r="14" fill="#D91A2A" opacity=".35" className="pulse-ring" /><circle cx={x} cy={y} r="6" fill="#D91A2A" stroke="#fff" strokeWidth="1.5" /><rect x={x + 12} y={y + 8} width="128" height="22" rx="3" fill="#D91A2A" /><text x={x + 76} y={y + 23} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">#452 · C1202 freinage</text></g>; })()}
    </svg>
  );
}

/* ---------- Carte locale Douala : Yassa Quarry → Douala Project Site (Bonabéri) ---------- */
export const ROUTE_884: [number, number][] = [[548, 262], [500, 246], [452, 226], [404, 206], [362, 194], [318, 182], [272, 170], [236, 160], [196, 146], [160, 130], [118, 112]];
const SEG = ROUTE_884.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE_884[i][0], p[1] - ROUTE_884[i][1]));
const LEN = SEG.reduce((a, b) => a + b, 0);
export function along(t: number): [number, number] {
  let d = Math.max(0, Math.min(1, t)) * LEN;
  for (let i = 0; i < SEG.length; i++) {
    if (d <= SEG[i]) { const k = d / SEG[i]; const a = ROUTE_884[i]; const b = ROUTE_884[i + 1]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
    d -= SEG[i];
  }
  return ROUTE_884[ROUTE_884.length - 1];
}

export function DeliveryMap({ progress, active, dark = true }: { progress: number; active: boolean; dark?: boolean }) {
  const [x, y] = along(progress);
  const pts = ROUTE_884.map((p) => p.join(',')).join(' ');
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label="Trajet Yassa Quarry vers Douala Project Site">
      <rect width="640" height="360" fill={dark ? '#071230' : '#EEF3FA'} />
      <g stroke={dark ? '#fff' : '#09183A'} strokeOpacity=".05">{Array.from({ length: 16 }).map((_, i) => <line key={'v' + i} x1={i * 40} x2={i * 40} y1="0" y2="360" />)}{Array.from({ length: 9 }).map((_, i) => <line key={'h' + i} y1={i * 40} y2={i * 40} x1="0" x2="640" />)}</g>
      <path d="M250 0 C 230 70, 262 120, 228 170 S 180 280, 214 360 L 150 360 C 128 290, 186 210, 196 160 S 196 60, 214 0 Z" fill={dark ? '#0F2A5C' : '#CFE0F5'} />
      <text x="168" y="300" fontSize="11" fill={dark ? '#5D86C9' : '#5E86C0'} fontStyle="italic">Wouri</text>
      <g stroke={dark ? '#1E3A75' : '#C8D3E4'} strokeWidth="5" fill="none" strokeLinecap="round"><path d="M362 194 L 380 40" /><path d="M404 206 L 430 340" /><path d="M300 178 L 320 330" /><path d="M560 300 L 452 226" /></g>
      <polyline points={pts} fill="none" stroke={dark ? '#1E3A75' : '#C8D3E4'} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={pts} fill="none" stroke="#3B8BFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={active ? '6 6' : undefined} className={active ? 'dash-flow' : undefined} />
      <text x="236" y="150" fontSize="10" fill={dark ? '#8FB0E8' : '#5E6B86'}>Pont du Wouri</text>
      <text x="350" y="222" fontSize="10" fill={dark ? '#8FB0E8' : '#5E6B86'}>Ndokoti</text>
      <g><rect x="520" y="270" width="104" height="36" rx="4" fill={dark ? '#0B1838' : '#fff'} stroke="#22C55E" /><text x="530" y="286" fontSize="11" fontWeight="700" fill={dark ? '#fff' : '#09183A'}>Yassa Quarry</text><text x="530" y="299" fontSize="9.5" fill={dark ? '#8FB0E8' : '#5E6B86'}>Départ · pesée</text><circle cx="548" cy="262" r="6" fill="#22C55E" /></g>
      <g><rect x="40" y="62" width="132" height="36" rx="4" fill={dark ? '#0B1838' : '#fff'} stroke="#F59E0B" /><text x="50" y="78" fontSize="11" fontWeight="700" fill={dark ? '#fff' : '#09183A'}>Douala Project Site</text><text x="50" y="91" fontSize="9.5" fill={dark ? '#8FB0E8' : '#5E6B86'}>Bonabéri · géorepérage 150 m</text><circle cx="118" cy="112" r="6" fill="#F59E0B" /><circle cx="118" cy="112" r="22" fill="none" stroke="#F59E0B" strokeDasharray="3 3" opacity=".7" /></g>
      <g transform={`translate(${x},${y})`} style={{ transition: 'transform .25s linear' }}>
        {active && <circle r="16" fill="#3B8BFF" opacity=".3" className="pulse-ring" />}
        <circle r="8" fill={progress >= 1 ? '#22C55E' : '#3B8BFF'} stroke="#fff" strokeWidth="2" />
        <rect x="-26" y="-32" width="52" height="18" rx="3" fill="#09183A" stroke="#3B8BFF" /><text y="-19" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">#418</text>
      </g>
    </svg>
  );
}
