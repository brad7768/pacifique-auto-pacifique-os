import { Hero } from '@/components/home/Hero';
import { Stats, Solutions, Chain, Aggregates, Network, Reasons, Brands, FinalCta } from '@/components/home/Sections';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Solutions />
      <Chain />
      <Aggregates />
      <Reasons />
      <Network />
      <Brands />
      <FinalCta />
    </>
  );
}
