import Header from '@/components/Header';
import Footer from '@/components/Footer';
import pool from '@/lib/db';

export default async function TeachersPage() {
  const [core] = await pool.query("SELECT * FROM teachers WHERE is_core = 1 AND status = 'active' ORDER BY display_order");
  const [teachers] = await pool.query("SELECT * FROM teachers WHERE is_core = 0 AND status = 'active' ORDER BY display_order");

  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 bg-[#111] border-b border-[#262626] text-center">
          <h1 className="text-5xl font-black">Our Teachers & Staff</h1>
          <p className="text-gray-500 mt-3"><a href="/" className="text-yellow-500 hover:underline">Home</a> <span className="mx-2">/</span> Teachers</p>
        </section>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12"><span className="tag">Leadership</span><h2 className="text-4xl font-black mt-4">Founder & Manager</h2></div>
            <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-16">
              {core.map(c => (
                <div key={c.id} className={`card text-center ${c.role === 'Founder' ? 'border-yellow-500/50' : ''}`}>
                  {c.image ? <img src={c.image} alt={c.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-2 border-yellow-500" />
                    : <div className="w-24 h-24 rounded-full bg-[#262626] mx-auto mb-4 flex items-center justify-center text-3xl font-black text-yellow-500 border-2 border-yellow-500">{c.initials}</div>}
                  <span className={`px-3 py-1 text-xs font-bold uppercase rounded-full ${c.role === 'Founder' ? 'bg-yellow-500/10 text-yellow-500' : 'bg-blue-500/10 text-blue-400'}`}>{c.role}</span>
                  <h3 className="text-xl font-bold mt-2">{c.name}</h3>
                  <p className="text-gray-400 text-sm mt-1">{c.subject}</p>
                </div>
              ))}
            </div>
            <div className="text-center mb-12"><span className="tag">Teaching Staff</span><h2 className="text-4xl font-black mt-4">Our Teachers</h2></div>
            <div className="grid md:grid-cols-3 gap-6">
              {teachers.map(t => (
                <div key={t.id} className="card text-center">
                  {t.image ? <img src={t.image} alt={t.name} className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-2 border-[#262626]" />
                    : <div className="w-20 h-20 rounded-full bg-[#262626] mx-auto mb-4 flex items-center justify-center text-xl font-black text-yellow-500">{t.initials}</div>}
                  <span className="px-3 py-1 bg-green-500/10 text-green-400 text-xs font-bold uppercase rounded-full">{t.role}</span>
                  <h3 className="text-lg font-bold mt-2">{t.name}</h3>
                  <p className="text-gray-400 text-sm mt-1">{t.subject}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}