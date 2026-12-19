/**
 * Chargement de gravier en 5 temps (boucle de 5 s) : la chargeuse charge au tas,
 * lève le godet, fait demi-tour, déverse dans la benne, le camion est chargé.
 * Illustration vectorielle animée en CSS (aucune vidéo à télécharger).
 * Sans animation (prefers-reduced-motion), la scène reste figée, camion chargé.
 */
const STEPS = ['Chargement', 'Levage', 'Demi-tour', 'Déversement', 'Camion chargé'];

function Stones({ n, x, y, w, h, seed = 1 }: { n: number; x: number; y: number; w: number; h: number; seed?: number }) {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const cx = x + rnd() * w;
        const cy = y + rnd() * h;
        const r = 1.6 + rnd() * 2.6;
        const shade = ['#7D8696', '#69727F', '#9AA2AE', '#565F6C', '#B4BBC6'][i % 5];
        return <circle key={i} cx={cx.toFixed(1)} cy={cy.toFixed(1)} r={r.toFixed(1)} fill={shade} />;
      })}
    </>
  );
}

export function LoadingAnimation() {
  return (
    <figure className="loadfx relative overflow-hidden rounded-lg bg-navy-950" aria-label="Animation : une chargeuse charge du gravier et le déverse dans un camion benne">
      <svg viewBox="0 70 800 270" className="block h-auto w-full" role="img" aria-hidden="true">
        <defs>
          <radialGradient id="lf-spot" cx="50%" cy="38%" r="65%">
            <stop offset="0" stopColor="#16306E" />
            <stop offset="1" stopColor="#050E24" />
          </radialGradient>
          <linearGradient id="lf-floor" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#0D2055" />
            <stop offset="1" stopColor="#050E24" />
          </linearGradient>
          <radialGradient id="lf-red" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#D91A2A" stopOpacity="0.35" />
            <stop offset="1" stopColor="#D91A2A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="340" fill="url(#lf-spot)" />
        <ellipse cx="140" cy="250" rx="180" ry="90" fill="url(#lf-red)" />
        <rect y="282" width="800" height="58" fill="url(#lf-floor)" />
        <line x1="0" x2="800" y1="282" y2="282" stroke="#2A4380" strokeWidth="1" />

        {/* Tas de gravier */}
        <path d="M-10 282 C 30 210, 90 168, 140 166 C 185 168, 220 222, 252 282 Z" fill="#4B5566" />
        <Stones n={260} x={14} y={178} w={222} h={102} seed={7} />

        {/* Camion benne (cabine à droite) */}
        <g>
          <ellipse cx="640" cy="286" rx="170" ry="7" fill="#000" opacity="0.35" />
          <rect x="478" y="236" width="300" height="16" rx="3" fill="#1B2A4A" />
          {/* benne */}
          <path d="M490 236 L496 168 L676 168 L676 236 Z" fill="#E7EAF0" />
          <path d="M496 168 L676 168" stroke="#FFFFFF" strokeWidth="4" />
          {[530, 566, 602, 638].map((x) => <line key={x} x1={x} x2={x} y1="172" y2="234" stroke="#C3C9D3" strokeWidth="3" />)}
          <rect x="490" y="226" width="186" height="6" fill="#D91A2A" />
          {/* chargement qui monte */}
          <g className="lf-heap">
            <path d="M500 170 C 540 132, 630 128, 672 170 Z" fill="#5B6577" />
            <Stones n={110} x={512} y={142} w={150} h={28} seed={3} />
          </g>
          {/* cabine */}
          <path d="M684 236 L684 150 Q684 140 694 140 L742 140 Q760 140 766 160 L776 200 L776 236 Z" fill="#FFFFFF" />
          <path d="M696 150 L740 150 Q752 150 756 164 L762 188 L696 188 Z" fill="#16306E" />
          <rect x="684" y="204" width="92" height="8" fill="#D91A2A" />
          {[530, 590, 728].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="262" r="22" fill="#0B1220" />
              <circle cx={cx} cy="262" r="10" fill="#C3C9D3" />
            </g>
          ))}
        </g>

        {/* Chargeuse */}
        <g className="lf-move">
          <g className="lf-flip">
            <ellipse cx="110" cy="284" rx="112" ry="6" fill="#000" opacity="0.35" />
            {/* bras + godet */}
            <g className="lf-arm">
              <path d="M112 200 L36 236" stroke="#E9ECF1" strokeWidth="14" strokeLinecap="round" />
              <path d="M112 200 L36 236" stroke="#C3C9D3" strokeWidth="4" strokeLinecap="round" />
              <g className="lf-bucket">
                <path d="M40 222 L4 224 Q-6 248 2 266 L40 262 Z" fill="#F2F4F7" stroke="#C3C9D3" strokeWidth="2" />
                <path d="M2 266 L-6 268" stroke="#D91A2A" strokeWidth="4" strokeLinecap="round" />
                <g className="lf-load">
                  <path d="M6 230 C 14 212, 34 212, 40 226 L 38 240 L 6 240 Z" fill="#5B6577" />
                  <Stones n={14} x={8} y={216} w={30} h={20} seed={11} />
                </g>
              </g>
            </g>
            {/* corps */}
            <path d="M96 252 L96 170 Q96 160 106 160 L150 160 Q158 160 158 170 L158 210 L214 210 Q222 210 222 218 L222 252 Z" fill="#FFFFFF" />
            <path d="M106 170 L148 170 L148 206 L106 206 Z" fill="#16306E" />
            <rect x="158" y="196" width="64" height="12" fill="#D91A2A" />
            <rect x="200" y="186" width="7" height="24" rx="2" fill="#9AA3B2" />
            <rect x="96" y="238" width="126" height="14" fill="#1B2A4A" />
            {[74, 182].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="258" r="26" fill="#0B1220" />
                <circle cx={cx} cy="258" r="12" fill="#D91A2A" />
                <circle cx={cx} cy="258" r="5" fill="#0B1220" />
              </g>
            ))}
          </g>
        </g>

        {/* Gravier qui tombe dans la benne */}
        <g className="lf-fall">
          <Stones n={26} x={486} y={150} w={44} h={30} seed={5} />
        </g>
      </svg>

      <ol className="grid grid-cols-5 border-t border-white/10 text-center">
        {STEPS.map((s, k) => (
          <li key={s} className="lf-step relative px-1 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/40 sm:text-[12px]" style={{ ['--k' as string]: k }}>
            <span className="text-red sm:mr-1">{k + 1}</span><span className="hidden sm:inline">{s}</span>
            <span className="lf-bar absolute inset-x-0 top-0 h-[2px] origin-left bg-red" />
          </li>
        ))}
      </ol>
      <figcaption className="absolute left-3 top-3 rounded-sm bg-white/95 px-2 py-1 text-[9px] sm:left-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900">Illustration animée</figcaption>
    </figure>
  );
}
