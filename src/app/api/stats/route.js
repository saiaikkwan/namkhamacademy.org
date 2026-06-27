import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import pool from '@/lib/db';

export async function GET() {
  try {
    await requireAuth();
    const [[{posts}]] = await pool.query("SELECT COUNT(*) as posts FROM posts");
    const [[{drafts}]] = await pool.query("SELECT COUNT(*) as drafts FROM posts WHERE status = 'draft'");
    const [[{courses}]] = await pool.query("SELECT COUNT(*) as courses FROM courses WHERE status = 'active'");
    const [[{teachers}]] = await pool.query("SELECT COUNT(*) as teachers FROM teachers WHERE is_core = 0 AND status = 'active'");
    const [[{unread}]] = await pool.query("SELECT COUNT(*) as unread FROM contact_messages WHERE is_read = 0");
    const [[{gallery}]] = await pool.query("SELECT COUNT(*) as gallery FROM gallery");
    return NextResponse.json({ stats: { posts, drafts, courses, teachers, unread, gallery } });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'Unauthorized' ? 401 : 500 });
  }
}