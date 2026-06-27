import { NextResponse } from 'next/server';

export function middleware(request) {
  const response = NextResponse.next();
  if (!request.nextUrl.pathname.startsWith('/api') && !request.nextUrl.pathname.startsWith('/_next') && !request.nextUrl.pathname.includes('.')) {
    const url = request.nextUrl.pathname;
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    const ua = request.headers.get('user-agent') || '';
    fetch(`${request.nextUrl.origin}/api/pageview`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page_url: url }),
    }).catch(() => {});
  }
  return response;
}