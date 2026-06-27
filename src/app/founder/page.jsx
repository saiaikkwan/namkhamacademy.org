'use client';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch('/api/stats').then(r => r.json()).then(d => d && setStats(d.stats));
  }, []);

  if (!stats) return <div className="text-gray-400"><i className="fas fa-spinner fa-spin mr-2"></i>Loading...</div>;

  const cards = [
    { label: 'Total Posts', value: stats.posts || 0, icon: 'fa-newspaper', color: 'text-yellow-500' },
    { label: 'Drafts', value: stats.drafts || 0, icon: 'fa-file-alt', color: 'text-gray-400' },
    { label: 'Active Courses', value: stats.courses || 0, icon: 'fa-book', color: 'text-green-400' },
    { label: 'Teachers', value: stats.teachers || 0, icon: 'fa-users', color: 'text-blue-400' },
    { label: 'Gallery', value: stats.gallery || 0, icon: 'fa-images', color: 'text-purple-400' },
    { label: 'Unread Messages', value: stats.unread || 0, icon: 'fa-envelope', color: 'text-red-400' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <a href="/" target="_blank" className="btn-primary text-sm">View Website <i className="fas fa-external-link-alt ml-1"></i></a>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {cards.map(c => (
          <div key={c.label} className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-5 text-center hover:border-yellow-500/30 transition">
            <i className={`fas ${c.icon} text-2xl ${c.color} mb-2`}></i>
            <div className="text-2xl font-black">{c.value}</div>
            <div className="text-gray-500 text-xs mt-1">{c.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}