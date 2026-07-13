'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Hero from '@/components/Hero';
import LoadingScreen from '@/components/LoadingScreen';

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : 'auto';

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [loading]);

  if (loading) {
    return <LoadingScreen onComplete={() => router.push('/memories')} />;
  }

  return <Hero onStart={() => setLoading(true)} />;
}
