import Header from '@/components/Header';
import Footer from '@/components/Footer';
import pool from '@/lib/db';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function ArticlePage({ params }) {
  const [rows] = await pool.query("SELECT * FROM posts WHERE slug = ? AND status = 'published'", [params.slug]);
  if (!rows.length) notFound();
  const post = rows[0];

  return (
    <>
      <Header />
      <main className="pt-28 pb-20">
        <article className="max-w-3xl mx-auto px-6">
          <div className="flex gap-3 mb-4">
            <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 text-xs rounded-full">{post.category}</span>
            <span className="text-gray-500 text-sm"><i className="fas fa-calendar mr-1"></i>{new Date(post.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <h1 className="text-4xl font-black mb-4">{post.title}</h1>
          <p className="text-gray-400 text-lg mb-8">{post.excerpt}</p>
          {post.image && <img src={post.image} alt={post.title} className="w-full rounded-2xl mb-8" />}
          <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: post.content }} />
          <div className="text-center mt-12">
            <Link href="/articles" className="px-6 py-3 border border-[#333] rounded-full text-sm font-semibold hover:border-yellow-500 hover:text-yellow-500 transition"><i className="fas fa-arrow-left mr-2"></i>Back to Articles</Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}