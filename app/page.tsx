import { Hero } from '@/components/home/Hero';
import { Solutions, Chain, Aggregates, Network, Reasons, Brands, FinalCta } from '@/components/home/Sections';

export default function Home() {
  return (
    <>
      <Hero />
      <Aggregates />
      <Solutions />
      <Chain />
      <Reasons />
      <Network />
      <Brands />
      <FinalCta />
    </>
  );
}
