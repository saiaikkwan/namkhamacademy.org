'use client';
import { useEffect, useState } from 'react';

export default function MessagesPage() {
  const [messages, setMessages] = useState([]);
  useEffect(() => { fetch('/api/messages').then(r => r.json()).then(d => Array.isArray(d) && setMessages(d)); }, []);
  const toggleRead = async (id) => { await fetch('/api/messages', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ toggle_read: true, id }) }); setMessages(msgs => msgs.map(m => m.id === id ? {...m, is_read: !m.is_read} : m)); };
  const handleDelete = async (id) => { if (confirm('Delete?')) { await fetch(`/api/messages?id=${id}`, { method: 'DELETE' }); setMessages(msgs => msgs.filter(m => m.id !== id)); } };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Messages ({messages.filter(m => !m.is_read).length} unread)</h1>
      <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead><tr className="bg-black text-yellow-500 text-xs uppercase"><th className="p-4">Status</th><th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Phone</th><th className="p-4">Date</th><th className="p-4">Actions</th></tr></thead>
          <tbody>{messages.map(m => (<>
            <tr key={m.id} className={`border-t border-[#262626] ${!m.is_read ? 'bg-yellow-500/5' : ''}`}>
              <td className="p-4">{m.is_read ? <i className="fas fa-check text-green-400"></i> : <i className="fas fa-circle text-blue-400 text-xs"></i>}</td>
              <td className="p-4 font-medium">{m.name}</td>
              <td className="p-4 text-gray-400">{m.email}</td>
              <td className="p-4 text-gray-400">{m.phone || '—'}</td>
              <td className="p-4 text-gray-500">{new Date(m.created_at).toLocaleDateString()}</td>
              <td className="p-4"><button onClick={() => toggleRead(m.id)} className="text-yellow-500 hover:underline mr-3 text-xs">{m.is_read ? 'Mark Unread' : 'Mark Read'}</button><button onClick={() => handleDelete(m.id)} className="text-red-400 hover:underline text-xs">Delete</button></td>
            </tr>
            <tr key={`msg-${m.id}`}><td colSpan="6" className="p-4 bg-black"><strong className="text-sm">Message:</strong><p className="text-gray-400 text-sm mt-1">{m.message}</p></td></tr>
          </>))}</tbody>
        </table>
      </div>
    </div>
  );
}