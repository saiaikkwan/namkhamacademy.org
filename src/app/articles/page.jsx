import Header from '@/components/Header';
import Footer from '@/components/Footer';
import pool from '@/lib/db';
import Link from 'next/link';

export default async function ArticlesPage({ searchParams }) {
  const page = parseInt(searchParams?.page) || 1;
  const limit = 9;
  const offset = (page - 1) * limit;
  const [[{ total }]] = await pool.query("SELECT COUNT(*) as total FROM posts WHERE status = 'published'");
  const [posts] = await pool.query("SELECT id, title, slug, excerpt, image, category, created_at FROM posts WHERE status = 'published' ORDER BY created_at DESC LIMIT ?,?", [offset, limit]);
  const totalPages = Math.ceil(total / limit);

  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 bg-[#111] border-b border-[#262626] text-center">
          <h1 className="text-5xl font-black">News & Articles</h1>
          <p className="text-gray-500 mt-3"><Link href="/" className="text-yellow-500 hover:underline">Home</Link> <span className="mx-2">/</span> News & Articles</p>
        </section>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-6">
              {posts.map(p => (
                <div key={p.id} className="bg-[#1A1A1A] border border-[#262626] rounded-2xl overflow-hidden hover:-translate-y-2 transition">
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
            {totalPages > 1 && (
              <div className="flex justify-center gap-3 mt-10">
                {Array.from({length: totalPages}, (_, i) => (
                  <Link key={i} href={`/articles?page=${i+1}`} className={`px-4 py-2 rounded-full text-sm font-semibold ${page === i+1 ? 'bg-yellow-500 text-black' : 'border border-[#333] hover:border-yellow-500'}`}>{i+1}</Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}