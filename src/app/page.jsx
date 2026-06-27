import Header from '@/components/Header';
import Footer from '@/components/Footer';
import pool from '@/lib/db';
import Link from 'next/link';

async function getData() {
  const [courses] = await pool.query("SELECT * FROM courses WHERE status IN ('active', 'coming_soon') ORDER BY created_at DESC LIMIT 3");
  const [posts] = await pool.query("SELECT id, title, slug, excerpt, image, category, created_at FROM posts WHERE status = 'published' ORDER BY created_at DESC LIMIT 3");
  return { courses, posts };
}

export default async function HomePage() {
  const { courses, posts } = await getData();

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="min-h-screen flex items-center pt-20 bg-gradient-to-br from-black via-black to-yellow-900/10">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-yellow-500 text-sm mb-6">
                <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
                Namkham, Shan State, Myanmar
              </span>
              <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6">
                Master English at{' '}
                <span className="bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent">Namkham Academy</span>
              </h1>
              <p className="text-gray-300 text-lg mb-8 max-w-lg">Empowering students across Shan State with world-class English education.</p>
              <div className="flex gap-4 flex-wrap mb-12">
                <Link href="/courses" className="btn-primary">Explore Courses <i className="fas fa-arrow-right"></i></Link>
                <Link href="/about" className="btn-outline"><i className="fas fa-play"></i> Learn About Us</Link>
              </div>
              <div className="flex gap-10">
                <div className="text-center"><div className="text-3xl font-black text-yellow-500">500+</div><div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Students</div></div>
                <div className="text-center"><div className="text-3xl font-black text-yellow-500">12+</div><div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Teachers</div></div>
                <div className="text-center"><div className="text-3xl font-black text-yellow-500">98%</div><div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Success Rate</div></div>
              </div>
            </div>
            <div className="hidden md:flex justify-center">
              <img src="/logo.svg" alt="Namkham Academy" className="w-80 h-80 opacity-80 animate-bounce-slow drop-shadow-[0_0_40px_rgba(255,193,7,0.4)]" />
            </div>
          </div>
        </section>

        {/* Mission/Vision/Values */}
        <section className="py-20 bg-[#111]">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <span className="tag">Why Choose Us</span>
            <h2 className="text-4xl font-black mt-4 mb-12">The Namkham Difference</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {icon:'fa-bullseye',title:'Our Mission',text:'To provide accessible, high-quality English education to students in Namkham and surrounding areas.'},
                {icon:'fa-eye',title:'Our Vision',text:'To become the leading English language institution in Shan State.'},
                {icon:'fa-heart',title:'Our Values',text:'Integrity, dedication, cultural respect, and commitment to every student\'s growth.'},
              ].map(c => (
                <div key={c.title} className="card">
                  <div className="w-14 h-14 bg-yellow-500/10 rounded-xl flex items-center justify-center mb-5">
                    <i className={`fas ${c.icon} text-yellow-500 text-2xl`}></i>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{c.title}</h3>
                  <p className="text-gray-400">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Courses */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <span className="tag">Programs</span>
            <h2 className="text-4xl font-black mt-4 mb-12">English Courses</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {courses.map(c => {
                const lvl = c.level.toLowerCase();
                const cls = lvl.includes('beginner')||lvl.includes('elementary')?'bg-green-500/10 text-green-400':lvl.includes('advanced')||lvl.includes('ielts')?'bg-red-500/10 text-red-400':'bg-yellow-500/10 text-yellow-500';
                return (
                  <div key={c.id} className="card text-left">
                    <span className={`px-3 py-1 text-xs font-bold uppercase rounded-full ${cls}`}>{c.level}</span>
                    <h3 className="text-xl font-bold mt-4 mb-2">{c.title}</h3>
                    <p className="text-gray-400 text-sm mb-4">{c.description}</p>
                    <div className="flex gap-4 text-sm text-gray-500 mb-4">
                      <span><i className="fas fa-clock mr-1 text-yellow-500"></i>{c.duration}</span>
                      <span><i className="fas fa-tag mr-1 text-yellow-500"></i>{c.price}</span>
                    </div>
                    <Link href="/courses" className="block text-center py-2 border border-[#333] rounded-full text-sm font-semibold hover:border-yellow-500 hover:text-yellow-500 transition">View Details</Link>
                  </div>
                );
              })}
            </div>
            <Link href="/courses" className="btn-primary mt-8">View All Courses <i className="fas fa-arrow-right"></i></Link>
          </div>
        </section>

        {/* Latest News */}
        <section className="py-20 bg-[#111]">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <span className="tag">Stay Updated</span>
            <h2 className="text-4xl font-black mt-4 mb-12">Latest News & Articles</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {posts.map(p => (
                <div key={p.id} className="bg-[#1A1A1A] border border-[#262626] rounded-2xl overflow-hidden text-left hover:-translate-y-2 transition">
                  {p.image && <img src={p.image} alt={p.title} className="w-full h-48 object-cover" />}
                  <div className="p-6">
                    <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 text-xs rounded-full">{p.category}</span>
                    <h3 className="text-lg font-bold mt-3 mb-2">{p.title}</h3>
                    <p className="text-gray-400 text-sm mb-4">{p.excerpt}</p>
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span><i className="fas fa-calendar mr-1 text-yellow-500"></i>{new Date(p.created_at).toLocaleDateString()}</span>
                      <Link href={`/articles/${p.slug}`} className="text-yellow-500 font-semibold hover:underline">Read More <i className="fas fa-arrow-right ml-1 text-xs"></i></Link>
                    </div>
                  </div>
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