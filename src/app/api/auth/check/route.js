import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';

export async function GET() {
  const user = await verifyToken();
  return NextResponse.json({ authenticated: !!user, username: user?.username || null });
}