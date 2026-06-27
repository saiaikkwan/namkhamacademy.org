import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import pool from '@/lib/db';

export async function GET(request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(request.url);
    if (searchParams.get('core') === '1') {
      const [rows] = await pool.query("SELECT * FROM teachers WHERE is_core = 1 ORDER BY display_order");
      return NextResponse.json(rows);
    }
    const [rows] = await pool.query("SELECT * FROM teachers WHERE is_core = 0 ORDER BY display_order");
    return NextResponse.json(rows);
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'Unauthorized' ? 401 : 500 });
  }
}

export async function POST(request) {
  try {
    await requireAuth();
    const { name, role, subject, bio } = await request.json();
    const parts = name.split(' ');
    const initials = parts.map(p => p[0].toUpperCase()).join('');
    const [result] = await pool.query('INSERT INTO teachers (name, initials, role, subject, bio, is_core, status) VALUES (?,?,?,?,?,0,?)', [name, initials, role, subject, bio, 'active']);
    return NextResponse.json({ success: true, id: result.insertId });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    await requireAuth();
    const { id, name, role, subject, bio } = await request.json();
    await pool.query('UPDATE teachers SET name=?, role=?, subject=?, bio=? WHERE id=? AND is_core=0', [name, role, subject, bio, id]);
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(request.url);
    await pool.query('DELETE FROM teachers WHERE id = ? AND is_core = 0', [searchParams.get('id')]);
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}