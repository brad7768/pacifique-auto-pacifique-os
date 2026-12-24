import type { Metadata } from 'next';
import { IndustryPage } from '@/components/ui/IndustryPage';
import { INDUSTRIES } from '@/lib/industries';

const ind = INDUSTRIES.find((i) => i.slug === 'mines')!;
export const metadata: Metadata = { title: ind.name, description: ind.lead };
export default function Page() { return <IndustryPage ind={ind} />; }
