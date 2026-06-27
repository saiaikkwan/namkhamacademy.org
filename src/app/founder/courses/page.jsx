'use client';
import { useEffect, useState } from 'react';

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState([]);
  const [editing, setEditing] = useState(null);
  const [alert, setAlert] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', level: 'Beginner', duration: '', price: '', start_date: '', end_date: '', status: 'coming_soon' });
  const levels = ['Beginner','Elementary','Pre-Intermediate','Intermediate','Upper-Intermediate','Advanced','IELTS Preparation'];
  const statuses = { active: 'Active', coming_soon: 'Coming Soon', past: 'Past Due', inactive: 'Inactive' };

  useEffect(() => { loadCourses(); }, []);
  const loadCourses = async () => { const res = await fetch('/api/courses'); setCourses(await res.json()); };
  const showAlert = (type, msg) => { setAlert({ type, msg }); setTimeout(() => setAlert(null), 3000); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = '/api/courses';
    const method = editing ? 'PUT' : 'POST';
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editing ? { ...form, id: editing.id } : form) });
    if ((await res.json()).success) {
      showAlert('success', editing ? 'Updated!' : 'Added!');
      setForm({ title: '', description: '', level: 'Beginner', duration: '', price: '', start_date: '', end_date: '', status: 'coming_soon' });
      setEditing(null); loadCourses();
    }
  };

  const handleEdit = (c) => { setEditing(c); setForm({ title: c.title, description: c.description, level: c.level, duration: c.duration, price: c.price, start_date: c.start_date || '', end_date: c.end_date || '', status: c.status }); };
  const handleDelete = async (id) => { if (confirm('Delete?')) { await fetch(`/api/courses?id=${id}`, { method: 'DELETE' }); loadCourses(); } };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">{editing ? 'Edit Course' : 'Manage Courses'}</h1>
      {alert && <div className={`p-4 rounded-lg mb-4 text-sm flex items-center gap-2 ${alert.type === 'success' ? 'bg-green-500/10 border border-green-500/30 text-green-400' : 'bg-red-500/10 border border-red-500/30 text-red-400'}`}><i className={`fas ${alert.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i> {alert.msg}</div>}
      <form onSubmit={handleSubmit} className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 mb-8">
        <div className="grid grid-cols-2 gap-4">
          <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Title</label><input value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white focus:border-yellow-500 focus:outline-none" required /></div>
          <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Level</label><select value={form.level} onChange={e => setForm({...form, level: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white">{levels.map(l => <option key={l}>{l}</option>)}</select></div>
          <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Duration</label><input value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white" /></div>
          <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Price</label><input value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white" /></div>
          <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Start Date</label><input type="date" value={form.start_date} onChange={e => setForm({...form, start_date: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white" /></div>
          <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">End Date</label><input type="date" value={form.end_date} onChange={e => setForm({...form, end_date: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white" /></div>
          <div className="mb-4 col-span-2"><label className="text-gray-400 text-sm mb-1 block">Description</label><textarea rows="3" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white focus:border-yellow-500 focus:outline-none resize-none" required /></div>
          <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Status</label><select value={form.status} onChange={e => setForm({...form, status: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white">{Object.entries(statuses).map(([k,v]) => <option key={k} value={k}>{v}</option>)}</select></div>
        </div>
        <button type="submit" className="btn-primary">{editing ? 'Update Course' : 'Add Course'}</button>
        {editing && <button type="button" onClick={() => { setEditing(null); setForm({ title: '', description: '', level: 'Beginner', duration: '', price: '', start_date: '', end_date: '', status: 'coming_soon' }); }} className="px-6 py-3 border border-[#262626] rounded-full text-sm font-semibold ml-3 hover:border-yellow-500 transition">Cancel</button>}
      </form>
      <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead><tr className="bg-black text-yellow-500 text-xs uppercase"><th className="p-4">Title</th><th className="p-4">Level</th><th className="p-4">Dates</th><th className="p-4">Status</th><th className="p-4">Actions</th></tr></thead>
          <tbody>{courses.map(c => (
            <tr key={c.id} className="border-t border-[#262626] hover:bg-white/5">
              <td className="p-4">{c.title}</td>
              <td className="p-4"><span className="px-2 py-1 bg-yellow-500/10 text-yellow-500 text-xs rounded-full">{c.level}</span></td>
              <td className="p-4 text-gray-500 text-xs">{c.start_date ? `${new Date(c.start_date).toLocaleDateString()} - ${new Date(c.end_date).toLocaleDateString()}` : '—'}</td>
              <td className="p-4"><span className={c.status === 'active' ? 'text-green-400' : c.status === 'coming_soon' ? 'text-blue-400' : c.status === 'past' ? 'text-red-400' : 'text-gray-500'}>● {c.status.replace('_',' ')}</span></td>
              <td className="p-4"><button onClick={() => handleEdit(c)} className="text-yellow-500 hover:underline mr-3 text-xs">Edit</button><button onClick={() => handleDelete(c.id)} className="text-red-400 hover:underline text-xs">Delete</button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}