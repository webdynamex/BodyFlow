import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE_SECONDS,
  verifyAdminIdToken,
} from '@/lib/firebase/admin-session';
import { getAdminAuth } from '@/lib/firebase/admin';

export const runtime = 'nodejs';

function hasSameOrigin(request: NextRequest) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  if (!origin || !host) return false;
  try {
    return new URL(origin).host.toLowerCase() === host.split(',')[0].trim().toLowerCase();
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!hasSameOrigin(request)) return NextResponse.json({ error: 'Заявката е невалидна.' }, { status: 403 });

  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== 'object' || !('idToken' in body) || typeof body.idToken !== 'string' || body.idToken.length > 10_000) {
      return NextResponse.json({ error: 'Входът не беше успешен.' }, { status: 400 });
    }

    const admin = await verifyAdminIdToken(body.idToken);
    if (!admin) return NextResponse.json({ error: 'Входът не беше успешен.' }, { status: 401 });

    const sessionCookie = await getAdminAuth().createSessionCookie(body.idToken, {
      expiresIn: ADMIN_SESSION_MAX_AGE_SECONDS * 1000,
    });
    const response = NextResponse.json({ ok: true });
    response.cookies.set(ADMIN_SESSION_COOKIE, sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: ADMIN_SESSION_MAX_AGE_SECONDS,
    });
    return response;
  } catch {
    return NextResponse.json({ error: 'Входът не беше успешен.' }, { status: 401 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!hasSameOrigin(request)) return NextResponse.json({ error: 'Заявката е невалидна.' }, { status: 403 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_SESSION_COOKIE, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return response;
}
