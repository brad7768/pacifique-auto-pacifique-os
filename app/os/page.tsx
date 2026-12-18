'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function OSIndex() {
  const r = useRouter();
  useEffect(() => { r.replace('/os/login/'); }, [r]);
  return null;
}
