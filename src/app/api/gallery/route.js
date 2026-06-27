import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import pool from '@/lib/db';

export async function GET() {
  try {
    await requireAuth();
    const [rows] = await pool.query("SELECT * FROM gallery ORDER BY created_at DESC");
    return NextResponse.json(rows);
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'Unauthorized' ? 401 : 500 });
  }
}

export async function POST(request) {
  try {
    await requireAuth();
    const formData = await request.formData();
    const file = formData.get('image');
    const caption = formData.get('caption');
    const category = formData.get('category');
    if (!file) return NextResponse.json({ error: 'No file' }, { status: 400 });
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const ext = file.name.split('.').pop();
    const filename = `${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
    const fs = require('fs');
    const path = require('path');
    const dir = path.join(process.cwd(), 'public', 'uploads', 'gallery');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, filename), buffer);
    const imageUrl = `/uploads/gallery/${filename}`;
    await pool.query('INSERT INTO gallery (image, caption, category) VALUES (?,?,?)', [imageUrl, caption, category]);
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const [[img]] = await pool.query('SELECT image FROM gallery WHERE id = ?', [id]);
    if (img) {
      const fs = require('fs');
      const filePath = path.join(process.cwd(), 'public', img.image);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await pool.query('DELETE FROM gallery WHERE id = ?', [id]);
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}