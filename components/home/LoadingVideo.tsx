'use client';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

/**
 * Chargement de gravier en 3D (rendu Blender, 5 s en boucle, sans son).
 * Engins stylisés, modélisés pour l'illustration. Sans animation : image fixe (camion chargé).
 * Repli vectoriel : components/home/LoadingAnimation.tsx.
 */
const STEPS = ['Chargement', 'Levage', 'Demi-tour', 'Déversement', 'Camion chargé'];
/** Début de chaque étape dans la vidéo (secondes). */
const AT = [0, 1.4, 2.0, 3.2, 4.3];

export function LoadingVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [step, setStep] = useState(4);
  useEffect(() => {
    const v = ref.current; if (!v) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) { v.removeAttribute('autoplay'); v.pause(); return; }
    const tick = () => { const t = v.currentTime; let k = 0; AT.forEach((a, i) => { if (t >= a) k = i; }); setStep(k); };
    v.addEventListener('timeupdate', tick);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.2 });
    io.observe(v);
    return () => { io.disconnect(); v.removeEventListener('timeupdate', tick); };
  }, []);
  return (
    <figure className="relative overflow-hidden rounded-lg bg-navy-950">
      <video ref={ref} className="block aspect-video h-auto w-full object-cover" poster="/videos/chargement-gravier-3d.webp" muted loop playsInline autoPlay preload="metadata"
        aria-label="Animation 3D : une chargeuse charge du gravier et le déverse dans un camion benne">
        <source src="/videos/chargement-gravier-3d.webm" type="video/webm" />
        <source src="/videos/chargement-gravier-3d.mp4" type="video/mp4" />
      </video>
      <ol className="grid grid-cols-5 border-t border-white/10 text-center">
        {STEPS.map((s, k) => (
          <li key={s} className={cn('relative px-1 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 sm:text-[12px]', k === step ? 'text-white' : 'text-white/40')}>
            <span className="text-red sm:mr-1">{k + 1}</span><span className="hidden sm:inline">{s}</span>
            <span className={cn('absolute inset-x-0 top-0 h-[2px] origin-left bg-red transition-transform duration-300', k === step ? 'scale-x-100' : 'scale-x-0')} />
          </li>
        ))}
      </ol>
      <figcaption className="absolute left-3 top-3 rounded-sm bg-white/95 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-navy-900 sm:left-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-[11px]">Illustration 3D</figcaption>
    </figure>
  );
}
