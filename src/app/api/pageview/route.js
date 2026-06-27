import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request) {
  try {
    const { page_url } = await request.json();
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    const ua = request.headers.get('user-agent') || '';
    await pool.query('INSERT INTO page_views (page_url, visitor_ip, user_agent) VALUES (?,?,?)', [page_url, ip, ua]);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false });
  }
}