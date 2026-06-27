import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import pool from '@/lib/db';
import { createToken } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(request) {
  try {
    const { username, password } = await request.json();
    const [rows] = await pool.query('SELECT * FROM users WHERE username = ? LIMIT 1', [username]);
    const user = rows[0];
    if (user && bcrypt.compareSync(password, user.password_hash)) {
      const token = await createToken(user.username);
      cookies().set('founder_token', token, { httpOnly: true, secure: true, sameSite: 'strict', maxAge: 28800, path: '/' });
      return NextResponse.json({ success: true, username: user.username });
    }
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}