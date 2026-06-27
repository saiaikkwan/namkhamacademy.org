import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import pool from '@/lib/db';

export async function GET() {
  try {
    await requireAuth();
    const [rows] = await pool.query("SELECT * FROM courses ORDER BY created_at DESC");
    return NextResponse.json(rows);
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'Unauthorized' ? 401 : 500 });
  }
}

export async function POST(request) {
  try {
    await requireAuth();
    const { title, description, level, duration, price, start_date, end_date, status } = await request.json();
    const [result] = await pool.query('INSERT INTO courses (title, description, level, duration, price, start_date, end_date, status) VALUES (?,?,?,?,?,?,?,?)', [title, description, level, duration, price, start_date || null, end_date || null, status || 'coming_soon']);
    return NextResponse.json({ success: true, id: result.insertId });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    await requireAuth();
    const { id, title, description, level, duration, price, start_date, end_date, status } = await request.json();
    await pool.query('UPDATE courses SET title=?, description=?, level=?, duration=?, price=?, start_date=?, end_date=?, status=? WHERE id=?', [title, description, level, duration, price, start_date || null, end_date || null, status, id]);
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(request.url);
    await pool.query('DELETE FROM courses WHERE id = ?', [searchParams.get('id')]);
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}