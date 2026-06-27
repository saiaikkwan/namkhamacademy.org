import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import pool from '@/lib/db';

export async function GET() {
  try {
    await requireAuth();
    const [rows] = await pool.query("SELECT * FROM contact_messages ORDER BY created_at DESC");
    return NextResponse.json(rows);
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'Unauthorized' ? 401 : 500 });
  }
}

export async function PUT(request) {
  try {
    await requireAuth();
    const { toggle_read, id } = await request.json();
    await pool.query('UPDATE contact_messages SET is_read = NOT is_read WHERE id = ?', [id]);
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(request.url);
    await pool.query('DELETE FROM contact_messages WHERE id = ?', [searchParams.get('id')]);
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}