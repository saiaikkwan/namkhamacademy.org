'use client';
import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    const data = await res.json();
    if (data.success) {
      setStatus({ type: 'success', msg: 'Thank you! We will get back to you soon.' });
      setForm({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setStatus(null), 4000);
    } else {
      setStatus({ type: 'error', msg: data.error || 'Something went wrong.' });
    }
  };

  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 bg-[#111] border-b border-[#262626] text-center">
          <h1 className="text-5xl font-black">Contact Us</h1>
          <p className="text-gray-500 mt-3"><a href="/" className="text-yellow-500 hover:underline">Home</a> <span className="mx-2">/</span> Contact</p>
        </section>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-[1fr_1.5fr] gap-12">
            <div className="flex flex-col gap-4">
              {[
                {icon:'fa-map-marker-alt',title:'Visit Us',text:'Main Road, Namkham\nShan State, Myanmar'},
                {icon:'fa-phone',title:'Call Us',text:'+95 9 123 456 789'},
                {icon:'fa-envelope',title:'Email',text:'saiaikkwan.pro@gmail.com'},
                {icon:'fa-clock',title:'Office Hours',text:'Mon - Sat: 8:00 AM - 5:00 PM\nSunday: Closed'},
              ].map(c => (
                <div key={c.title} className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-5 flex gap-4 hover:border-yellow-500/30 transition">
                  <div className="w-12 h-12 bg-yellow-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <i className={`fas ${c.icon} text-yellow-500`}></i>
                  </div>
                  <div><h4 className="font-bold text-sm">{c.title}</h4><p className="text-gray-400 text-sm whitespace-pre-line">{c.text}</p></div>
                </div>
              ))}
            </div>
            <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-8">
              {status && (
                <div className={`p-4 rounded-lg mb-4 text-sm flex items-center gap-2 ${status.type === 'success' ? 'bg-green-500/10 border border-green-500/30 text-green-400' : 'bg-red-500/10 border border-red-500/30 text-red-400'}`}>
                  <i className={`fas ${status.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i> {status.msg}
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">Send Us a Message</h3>
              <p className="text-gray-400 text-sm mb-6">Have questions about courses or enrollment? We&apos;ll get back to you promptly.</p>
              <form onSubmit={handleSubmit}>
                <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Your Name <span className="text-yellow-500">*</span></label><input value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white focus:border-yellow-500 focus:outline-none transition" required /></div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div><label className="text-gray-400 text-sm mb-1 block">Email <span className="text-yellow-500">*</span></label><input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white focus:border-yellow-500 focus:outline-none transition" required /></div>
                  <div><label className="text-gray-400 text-sm mb-1 block">Phone</label><input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white focus:border-yellow-500 focus:outline-none transition" /></div>
                </div>
                <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Message <span className="text-yellow-500">*</span></label><textarea rows="5" value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white focus:border-yellow-500 focus:outline-none transition resize-none" required /></div>
                <button type="submit" className="w-full p-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition inline-flex items-center justify-center gap-2">Send Message <i className="fas fa-paper-plane"></i></button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}