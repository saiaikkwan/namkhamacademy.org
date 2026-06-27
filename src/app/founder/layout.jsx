'use client';
import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';

export default function FounderLayout({ children }) {
  const [authenticated, setAuthenticated] = useState(null);

  useEffect(() => {
    fetch('/api/auth/check').then(r => r.json()).then(d => {
      setAuthenticated(d.authenticated);
      if (!d.authenticated) window.location.href = '/founder/login';
    });
  }, []);

  if (authenticated === null) return <div className="min-h-screen bg-black flex items-center justify-center text-yellow-500"><i className="fas fa-spinner fa-spin mr-2"></i> Loading...</div>;
  if (!authenticated) return null;

  return (
    <div className="flex min-h-screen bg-black">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">{children}</main>
    </div>
  );
}