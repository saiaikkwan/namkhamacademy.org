import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import pool from '@/lib/db';

export async function GET(request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || 'all';
    let query = "SELECT id, title, slug, excerpt, category, status, image, created_at, updated_at FROM posts";
    const params = [];
    if (status === 'draft') { query += " WHERE status = 'draft' ORDER BY updated_at DESC"; }
    else if (status === 'published') { query += " WHERE status = 'published' ORDER BY created_at DESC"; }
    else { query += " ORDER BY created_at DESC"; }
    const [rows] = await pool.query(query, params);
    return NextResponse.json(rows);
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'Unauthorized' ? 401 : 500 });
  }
}

export async function POST(request) {
  try {
    await requireAuth();
    const { title, excerpt, content, category, status } = await request.json();
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const [result] = await pool.query('INSERT INTO posts (title, slug, excerpt, content, category, status) VALUES (?,?,?,?,?,?)', [title, slug, excerpt, content, category, status]);
    return NextResponse.json({ success: true, id: result.insertId });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    await requireAuth();
    const { id, title, excerpt, content, category, status } = await request.json();
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    await pool.query('UPDATE posts SET title=?, slug=?, excerpt=?, content=?, category=?, status=? WHERE id=?', [title, slug, excerpt, content, category, status, id]);
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(request.url);
    await pool.query('DELETE FROM posts WHERE id = ?', [searchParams.get('id')]);
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}