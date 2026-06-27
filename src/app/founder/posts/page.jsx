'use client';
import { useEffect, useState } from 'react';

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [alert, setAlert] = useState(null);
  const [form, setForm] = useState({ title: '', excerpt: '', content: '', category: 'General', status: 'published' });

  useEffect(() => { loadPosts(); }, []);

  const loadPosts = async () => {
    const res = await fetch('/api/posts?status=published');
    const data = await res.json();
    if (Array.isArray(data)) setPosts(data);
  };

  const showAlert = (type, msg) => { setAlert({ type, msg }); setTimeout(() => setAlert(null), 3000); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = '/api/posts';
    const method = editing ? 'PUT' : 'POST';
    const body = editing ? { ...form, id: editing.id } : form;
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json();
    if (data.success) {
      showAlert('success', editing ? 'Post updated!' : 'Post published!');
      setForm({ title: '', excerpt: '', content: '', category: 'General', status: 'published' });
      setEditing(null);
      loadPosts();
    }
  };

  const handleEdit = (post) => { setEditing(post); setForm({ title: post.title, excerpt: post.excerpt, content: post.content, category: post.category, status: post.status }); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const handleDelete = async (id) => { if (confirm('Delete?')) { await fetch(`/api/posts?id=${id}`, { method: 'DELETE' }); loadPosts(); } };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">{editing ? 'Edit Post' : 'Create New Post'}</h1>
      {alert && <div className={`p-4 rounded-lg mb-4 text-sm flex items-center gap-2 ${alert.type === 'success' ? 'bg-green-500/10 border border-green-500/30 text-green-400' : 'bg-red-500/10 border border-red-500/30 text-red-400'}`}><i className={`fas ${alert.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i> {alert.msg}</div>}
      <form onSubmit={handleSubmit} className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 mb-8">
        <div className="grid md:grid-cols-[2fr_1fr] gap-6">
          <div>
            <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Title</label><input value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white focus:border-yellow-500 focus:outline-none" required /></div>
            <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Excerpt</label><textarea rows="3" value={form.excerpt} onChange={e => setForm({...form, excerpt: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white focus:border-yellow-500 focus:outline-none resize-none" required /></div>
            <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Content (HTML)</label><textarea rows="12" value={form.content} onChange={e => setForm({...form, content: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white focus:border-yellow-500 focus:outline-none resize-none font-mono text-sm" required /></div>
          </div>
          <div>
            <div className="bg-black border border-[#262626] rounded-xl p-4 mb-4">
              <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Status</label><select value={form.status} onChange={e => setForm({...form, status: e.target.value})} className="w-full p-3 bg-[#111] border border-[#262626] rounded-lg text-white"><option value="published">Published</option><option value="draft">Draft</option></select></div>
              <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Category</label><select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full p-3 bg-[#111] border border-[#262626] rounded-lg text-white">{['General','News','Events','Student Success','Educational'].map(c => <option key={c}>{c}</option>)}</select></div>
            </div>
            <button type="submit" className="btn-primary w-full justify-center">{editing ? 'Update Post' : 'Publish Post'}</button>
            {editing && <button type="button" onClick={() => { setEditing(null); setForm({ title: '', excerpt: '', content: '', category: 'General', status: 'published' }); }} className="w-full p-3 border border-[#262626] rounded-full text-sm font-semibold mt-2 hover:border-yellow-500 transition">Cancel</button>}
          </div>
        </div>
      </form>
      <h3 className="text-yellow-500 font-bold mb-4">Recent Posts</h3>
      <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead><tr className="bg-black text-yellow-500 text-xs uppercase"><th className="p-4">Title</th><th className="p-4">Category</th><th className="p-4">Status</th><th className="p-4">Date</th><th className="p-4">Actions</th></tr></thead>
          <tbody>{posts.map(p => (
            <tr key={p.id} className="border-t border-[#262626] hover:bg-white/5">
              <td className="p-4">{p.title}</td>
              <td className="p-4"><span className="px-2 py-1 bg-yellow-500/10 text-yellow-500 text-xs rounded-full">{p.category}</span></td>
              <td className="p-4"><span className={p.status === 'published' ? 'text-green-400' : 'text-gray-500'}>● {p.status}</span></td>
              <td className="p-4 text-gray-500">{new Date(p.created_at).toLocaleDateString()}</td>
              <td className="p-4"><button onClick={() => handleEdit(p)} className="text-yellow-500 hover:underline mr-3 text-xs">Edit</button><button onClick={() => handleDelete(p.id)} className="text-red-400 hover:underline text-xs">Delete</button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}