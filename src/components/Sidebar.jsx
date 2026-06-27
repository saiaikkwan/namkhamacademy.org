'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();
  const links = [
    { href: '/founder', icon: 'fa-th-large', label: 'Dashboard' },
    { href: '/founder/posts', icon: 'fa-pen', label: 'New Post' },
    { href: '/founder/drafts', icon: 'fa-file-alt', label: 'Drafts' },
    { href: '/founder/courses', icon: 'fa-book', label: 'Courses' },
    { href: '/founder/teachers', icon: 'fa-users', label: 'Teachers' },
    { href: '/founder/gallery', icon: 'fa-images', label: 'Gallery' },
    { href: '/founder/messages', icon: 'fa-envelope', label: 'Messages' },
    { href: '/founder/analytics', icon: 'fa-chart-bar', label: 'Analytics' },
  ];

  const handleLogout = async () => {
    await fetch('/api/auth/logout');
    window.location.href = '/founder/login';
  };

  return (
    <aside className="fixed top-0 left-0 w-64 h-screen bg-[#1A1A1A] border-r border-[#262626] p-5 overflow-y-auto z-50">
      <div className="text-center mb-8">
        <img src="/logo.png" alt="Logo" className="w-12 h-12 mx-auto mb-2 rounded-lg" />
        <h2 className="text-yellow-500 font-bold">Namkham Academy</h2>
      </div>
      <nav className="flex flex-col gap-1">
        {links.map(l => (
          <Link key={l.href} href={l.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${pathname === l.href ? 'bg-black text-yellow-500' : 'text-gray-400 hover:bg-black hover:text-white'}`}>
            <i className={`fas ${l.icon} w-5 text-center`}></i> {l.label}
          </Link>
        ))}
        <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-400 hover:bg-black hover:text-white mt-4">
          <i className="fas fa-sign-out-alt w-5 text-center"></i> Logout
        </button>
      </nav>
    </aside>
  );
}