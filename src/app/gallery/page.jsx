import Header from '@/components/Header';
import Footer from '@/components/Footer';
import pool from '@/lib/db';

export default async function GalleryPage({ searchParams }) {
  const category = searchParams?.category || 'All';
  let query = "SELECT * FROM gallery";
  const params = [];
  if (category !== 'All') { query += " WHERE category = ?"; params.push(category); }
  query += " ORDER BY created_at DESC";
  const [images] = await pool.query(query, params);
  const [cats] = await pool.query("SELECT DISTINCT category FROM gallery");

  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 bg-[#111] border-b border-[#262626] text-center">
          <h1 className="text-5xl font-black">Gallery</h1>
          <p className="text-gray-500 mt-3"><a href="/" className="text-yellow-500 hover:underline">Home</a> <span className="mx-2">/</span> Gallery</p>
        </section>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-center gap-3 mb-10 flex-wrap">
              <a href="/gallery" className={`px-4 py-2 rounded-full text-sm font-semibold ${category === 'All' ? 'bg-yellow-500 text-black' : 'border border-[#333] hover:border-yellow-500'}`}>All</a>
              {cats.map(c => (
                <a key={c.category} href={`/gallery?category=${c.category}`} className={`px-4 py-2 rounded-full text-sm font-semibold ${category === c.category ? 'bg-yellow-500 text-black' : 'border border-[#333] hover:border-yellow-500'}`}>{c.category}</a>
              ))}
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {images.map(img => (
                <div key={img.id} className="relative rounded-xl overflow-hidden aspect-[4/3] bg-[#1A1A1A] border border-[#262626] group cursor-pointer">
                  <img src={img.image} alt={img.caption} className="w-full h-full object-cover group-hover:scale-105 transition" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                    <p className="text-sm">{img.caption}</p>
                    <span className="text-xs text-yellow-500">{img.category}</span>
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