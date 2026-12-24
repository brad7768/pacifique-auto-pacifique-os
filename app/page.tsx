import { Financing } from '@/components/home/Financing';
import { Hero } from '@/components/home/Hero';
import { Materials } from '@/components/home/Materials';
import { PartsLine } from '@/components/home/PartsLine';
import { TruckDetails } from '@/components/home/TruckDetails';
import { TruckViews } from '@/components/home/TruckViews';
import { Solutions, Chain, Aggregates, Network, Reasons, Brands, FinalCta } from '@/components/home/Sections';

export default function Home() {
  return (
    <>
      <Hero />
      <Aggregates />
      <Materials />
      <PartsLine />
      <TruckViews />
      <TruckDetails />
      <Financing />
      <Solutions />
      <Chain />
      <Reasons />
      <Network />
      <Brands />
      <FinalCta />
    </>
  );
}
