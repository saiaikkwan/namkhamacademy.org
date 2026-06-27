import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 bg-[#111] border-b border-[#262626] text-center">
          <h1 className="text-5xl font-black">About Namkham Academy</h1>
          <p className="text-gray-500 mt-3"><a href="/" className="text-yellow-500 hover:underline">Home</a> <span className="mx-2">/</span> About Us</p>
        </section>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <div className="bg-[#1A1A1A] aspect-[4/3] rounded-2xl border border-[#262626] flex items-center justify-center">
              <i className="fas fa-school text-7xl text-yellow-500/30"></i>
            </div>
            <div>
              <span className="tag">Our Story</span>
              <h2 className="text-4xl font-black mt-4 mb-6">Bringing Quality English Education to Shan State</h2>
              <p className="text-gray-300 mb-4">Namkham Academy was founded with a simple yet powerful mission: to provide accessible, high-quality English education to students in Namkham and the surrounding communities of Shan State.</p>
              <p className="text-gray-300 mb-4">We recognized that English proficiency is not just a subject — it&apos;s a gateway to higher education, meaningful careers, and global connections.</p>
              <p className="text-gray-300">Today, Namkham Academy stands as a beacon of learning in the region, with experienced teachers, a modern curriculum, and a supportive learning environment.</p>
            </div>
          </div>
        </section>
        <section className="py-20 bg-[#111]">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <span className="tag">Our Purpose</span>
            <h2 className="text-4xl font-black mt-4 mb-12">Mission & Vision</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {icon:'fa-bullseye',title:'Our Mission',text:'To deliver world-class English language instruction that empowers students with communication skills for academic success, career advancement, and global citizenship.'},
                {icon:'fa-eye',title:'Our Vision',text:'To be the leading English language institution in Shan State, recognized for producing confident, articulate graduates who compete on the global stage.'},
                {icon:'fa-star',title:'Core Values',text:'Excellence in teaching, respect for every learner, cultural pride, continuous improvement, and community commitment guide our daily work.'},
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
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="tag">Why Namkham Academy</span>
              <h2 className="text-4xl font-black mt-4 mb-6">What Makes Us Different</h2>
              <div className="flex flex-col gap-4">
                {[
                  {icon:'fa-chalkboard-teacher',title:'Qualified Teachers',desc:'Our instructors are trained professionals with years of teaching experience.'},
                  {icon:'fa-users',title:'Small Class Sizes',desc:'We limit class sizes to ensure every student receives personal attention.'},
                  {icon:'fa-laptop',title:'Modern Curriculum',desc:'Our materials blend traditional methods with digital resources.'},
                  {icon:'fa-handshake',title:'Community Focus',desc:'We understand the local context and tailor our approach to Shan State students.'},
                ].map(f => (
                  <div key={f.title} className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-yellow-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <i className={`fas ${f.icon} text-yellow-500`}></i>
                    </div>
                    <div><strong className="block text-white">{f.title}</strong><span className="text-gray-400 text-sm">{f.desc}</span></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-[#1A1A1A] aspect-[4/3] rounded-2xl border border-[#262626] flex items-center justify-center">
              <i className="fas fa-graduation-cap text-7xl text-yellow-500/30"></i>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}