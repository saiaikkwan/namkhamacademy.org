import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET() {
  cookies().delete('founder_token');
  return NextResponse.json({ success: true });
}