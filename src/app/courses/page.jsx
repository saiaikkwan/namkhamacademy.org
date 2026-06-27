import Header from '@/components/Header';
import Footer from '@/components/Footer';
import pool from '@/lib/db';

export default async function CoursesPage() {
  const [courses] = await pool.query("SELECT * FROM courses WHERE status IN ('active', 'coming_soon') ORDER BY FIELD(status, 'active', 'coming_soon'), start_date ASC");

  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 bg-[#111] border-b border-[#262626] text-center">
          <h1 className="text-5xl font-black">Our Courses</h1>
          <p className="text-gray-500 mt-3"><a href="/" className="text-yellow-500 hover:underline">Home</a> <span className="mx-2">/</span> Courses</p>
        </section>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="tag">Programs</span>
              <h2 className="text-4xl font-black mt-4">English Courses for All Levels</h2>
              <p className="text-gray-400 mt-2">Choose the right course for your level and learning goals.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {courses.map(c => {
                const lvl = c.level.toLowerCase();
                const cls = lvl.includes('beginner')||lvl.includes('elementary')?'bg-green-500/10 text-green-400':lvl.includes('advanced')||lvl.includes('ielts')?'bg-red-500/10 text-red-400':'bg-yellow-500/10 text-yellow-500';
                return (
                  <div key={c.id} className="card text-left relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 scale-x-0 group-hover:scale-x-100 transition origin-left" />
                    <span className={`px-3 py-1 text-xs font-bold uppercase rounded-full ${cls}`}>{c.level}</span>
                    {c.status === 'coming_soon' && <span className="ml-2 px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-full">Coming Soon</span>}
                    <h3 className="text-xl font-bold mt-4 mb-2">{c.title}</h3>
                    <p className="text-gray-400 text-sm mb-4">{c.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                      <span><i className="fas fa-clock mr-1 text-yellow-500"></i>{c.duration}</span>
                      {c.start_date && <span><i className="fas fa-calendar mr-1 text-yellow-500"></i>{new Date(c.start_date).toLocaleDateString()} - {new Date(c.end_date).toLocaleDateString()}</span>}
                      <span><i className="fas fa-tag mr-1 text-yellow-500"></i>{c.price}</span>
                    </div>
                    <a href="/contact" className="block text-center py-2 border border-[#333] rounded-full text-sm font-semibold hover:border-yellow-500 hover:text-yellow-500 transition">Enroll Now</a>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}