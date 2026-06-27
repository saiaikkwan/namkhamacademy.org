'use client';
import { useEffect, useState } from 'react';

export default function AdminTeachersPage() {
  const [teachers, setTeachers] = useState([]);
  const [core, setCore] = useState([]);
  const [editing, setEditing] = useState(null);
  const [alert, setAlert] = useState(null);
  const [form, setForm] = useState({ name: '', role: 'Teacher', subject: '', bio: '' });
  const roles = ['Teacher','Coach','Senior Teacher','Assistant Teacher','Trainer','Mentor','Instructor'];

  useEffect(() => { loadData(); }, []);
  const loadData = async () => {
    const t = await (await fetch('/api/teachers')).json(); setTeachers(t);
    const c = await (await fetch('/api/teachers?core=1')).json(); setCore(c);
  };
  const showAlert = (type, msg) => { setAlert({ type, msg }); setTimeout(() => setAlert(null), 3000); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = '/api/teachers';
    const method = editing ? 'PUT' : 'POST';
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editing ? { ...form, id: editing.id } : form) });
    if ((await res.json()).success) {
      showAlert('success', editing ? 'Updated!' : 'Added!');
      setForm({ name: '', role: 'Teacher', subject: '', bio: '' }); setEditing(null); loadData();
    }
  };
  const handleEdit = (t) => { setEditing(t); setForm({ name: t.name, role: t.role, subject: t.subject || '', bio: t.bio || '' }); };
  const handleDelete = async (id) => { if (confirm('Delete?')) { await fetch(`/api/teachers?id=${id}`, { method: 'DELETE' }); loadData(); } };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Manage Teachers</h1>
      {alert && <div className={`p-4 rounded-lg mb-4 text-sm flex items-center gap-2 ${alert.type === 'success' ? 'bg-green-500/10 border border-green-500/30 text-green-400' : 'bg-red-500/10 border border-red-500/30 text-red-400'}`}><i className={`fas ${alert.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i> {alert.msg}</div>}
      <h3 className="text-yellow-500 font-bold mb-4">Leadership</h3>
      <div className="grid grid-cols-2 gap-4 mb-8">
        {core.map(c => (
          <div key={c.id} className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-4 flex items-center gap-4">
            {c.image ? <img src={c.image} className="w-14 h-14 rounded-full object-cover border-2 border-yellow-500" /> : <div className="w-14 h-14 rounded-full bg-[#262626] flex items-center justify-center font-black text-yellow-500 border-2 border-yellow-500">{c.initials}</div>}
            <div><strong>{c.name}</strong><br /><span className="px-2 py-1 bg-yellow-500/10 text-yellow-500 text-xs rounded-full">{c.role}</span></div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 mb-8">
        <h3 className="text-yellow-500 font-bold mb-4">{editing ? 'Edit Teacher' : 'Add New Teacher'}</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Full Name</label><input value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white focus:border-yellow-500 focus:outline-none" required /></div>
          <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Role</label><select value={form.role} onChange={e => setForm({...form, role: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white">{roles.map(r => <option key={r}>{r}</option>)}</select></div>
          <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Subject</label><input value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white" /></div>
          <div className="mb-4 col-span-2"><label className="text-gray-400 text-sm mb-1 block">Bio</label><textarea rows="3" value={form.bio} onChange={e => setForm({...form, bio: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white resize-none" /></div>
        </div>
        <button type="submit" className="btn-primary">{editing ? 'Update Teacher' : 'Add Teacher'}</button>
        {editing && <button type="button" onClick={() => { setEditing(null); setForm({ name: '', role: 'Teacher', subject: '', bio: '' }); }} className="px-6 py-3 border border-[#262626] rounded-full text-sm font-semibold ml-3 hover:border-yellow-500 transition">Cancel</button>}
      </form>
      <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead><tr className="bg-black text-yellow-500 text-xs uppercase"><th className="p-4">Name</th><th className="p-4">Role</th><th className="p-4">Actions</th></tr></thead>
          <tbody>{teachers.map(t => (
            <tr key={t.id} className="border-t border-[#262626] hover:bg-white/5">
              <td className="p-4">{t.name}</td>
              <td className="p-4"><span className="px-2 py-1 bg-green-500/10 text-green-400 text-xs rounded-full">{t.role}</span></td>
              <td className="p-4"><button onClick={() => handleEdit(t)} className="text-yellow-500 hover:underline mr-3 text-xs">Edit</button><button onClick={() => handleDelete(t.id)} className="text-red-400 hover:underline text-xs">Delete</button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}