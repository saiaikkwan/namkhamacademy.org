'use client';
import { useEffect, useState } from 'react';

export default function DraftsPage() {
  const [drafts, setDrafts] = useState([]);
  useEffect(() => { fetch('/api/posts?status=draft').then(r => r.json()).then(d => Array.isArray(d) && setDrafts(d)); }, []);
  const handleDelete = async (id) => { if (confirm('Delete?')) { await fetch(`/api/posts?id=${id}`, { method: 'DELETE' }); setDrafts(drafts.filter(d => d.id !== id)); } };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Drafts</h1>
      {drafts.length === 0 ? <p className="text-gray-500">No drafts saved.</p> : (
        <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead><tr className="bg-black text-yellow-500 text-xs uppercase"><th className="p-4">Title</th><th className="p-4">Category</th><th className="p-4">Updated</th><th className="p-4">Actions</th></tr></thead>
            <tbody>{drafts.map(d => (
              <tr key={d.id} className="border-t border-[#262626] hover:bg-white/5">
                <td className="p-4 font-medium">{d.title}</td>
                <td className="p-4"><span className="px-2 py-1 bg-yellow-500/10 text-yellow-500 text-xs rounded-full">{d.category}</span></td>
                <td className="p-4 text-gray-500">{new Date(d.updated_at).toLocaleDateString()}</td>
                <td className="p-4"><button onClick={() => handleDelete(d.id)} className="text-red-400 hover:underline text-xs">Delete</button></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}