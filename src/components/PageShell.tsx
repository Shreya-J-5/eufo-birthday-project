import type { ReactNode } from 'react';
import Background from '@/components/Background';
import Navbar from '@/components/Navbar';

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <Background />
      <Navbar />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center px-4 py-16 md:px-8 md:py-20">
        <div className="mx-auto w-full">{children}</div>
      </div>
    </main>
  );
}
