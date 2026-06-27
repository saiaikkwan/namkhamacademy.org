'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/courses', label: 'Courses' },
    { href: '/articles', label: 'News & Articles' },
    { href: '/teachers', label: 'Teachers' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-xl border-b border-white/5 h-20">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="Logo" className="w-11 h-11 rounded-xl bg-white/10 p-1.5" />
          <span className="text-lg font-medium">Namkham <strong className="text-yellow-500 font-extrabold">Academy</strong></span>
        </Link>
        <nav className={`${open ? 'flex' : 'hidden'} md:flex flex-col md:flex-row absolute md:relative top-20 md:top-0 left-0 w-full md:w-auto bg-black/95 md:bg-transparent p-6 md:p-0 gap-6 z-40`}>
          {links.map(l => (
            <Link key={l.href} href={l.href} className="text-gray-400 hover:text-white font-medium transition" onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="/founder" target="_blank" className="px-4 py-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full text-yellow-500 text-sm font-semibold hover:bg-yellow-500 hover:text-black transition">
            <i className="fas fa-lock mr-1"></i> Staff
          </a>
          <button className="md:hidden flex flex-col gap-1.5 p-1" onClick={() => setOpen(!open)}>
            <span className={`w-6 h-0.5 bg-white transition ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-0.5 bg-white transition ${open ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-0.5 bg-white transition ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>
    </header>
  );
}