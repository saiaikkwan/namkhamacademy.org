import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import pool from '@/lib/db';

export async function GET() {
  try {
    await requireAuth();
    const [[{total}]] = await pool.query("SELECT COUNT(*) as total FROM page_views");
    const [[{today}]] = await pool.query("SELECT COUNT(*) as today FROM page_views WHERE DATE(viewed_at) = CURDATE()");
    const [[{month}]] = await pool.query("SELECT COUNT(*) as month FROM page_views WHERE MONTH(viewed_at) = MONTH(CURDATE()) AND YEAR(viewed_at) = YEAR(CURDATE())");
    const [[{unique}]] = await pool.query("SELECT COUNT(DISTINCT visitor_ip) as unique FROM page_views WHERE DATE(viewed_at) = CURDATE()");
    const [top] = await pool.query("SELECT page_url, COUNT(*) as views FROM page_views GROUP BY page_url ORDER BY views DESC LIMIT 10");
    const [recent] = await pool.query("SELECT * FROM page_views ORDER BY viewed_at DESC LIMIT 20");
    return NextResponse.json({ total, today, month, unique, top_pages: top, recent });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'Unauthorized' ? 401 : 500 });
  }
}