import { OSShell } from '@/components/os/shell';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <OSShell>{children}</OSShell>;
}
