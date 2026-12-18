import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="bg-paper">
      <div className="wrap flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="eyebrow">Erreur 404</p>
        <h1 className="h1 mt-5 text-navy-900">Page introuvable</h1>
        <p className="lead mt-6 max-w-xl">Cette page n&apos;existe pas ou a été déplacée.</p>
        <Link href="/" className="btn-primary mt-10">Retour à l&apos;accueil</Link>
      </div>
    </section>
  );
}
