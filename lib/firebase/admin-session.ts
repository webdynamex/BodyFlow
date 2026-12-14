import 'server-only';
import { getAdminAuth, getAdminDb } from './admin';

export const ADMIN_SESSION_COOKIE = 'bodyflow_session';
export const ADMIN_SESSION_MAX_AGE_SECONDS = 5 * 24 * 60 * 60;

export type AdminSession = {
  uid: string;
  email: string;
  role: 'owner' | 'admin';
};

export async function verifyAdminIdToken(idToken: string): Promise<AdminSession | null> {
  const decoded = await getAdminAuth().verifyIdToken(idToken, true);
  if (!decoded.uid || !decoded.email || decoded.email_verified !== true) return null;

  const admin = await getAdminDb().collection('administrators').doc(decoded.uid).get();
  const data = admin.data();
  if (!admin.exists || data?.active !== true || (data.role !== 'owner' && data.role !== 'admin')) {
    return null;
  }

  return { uid: decoded.uid, email: decoded.email, role: data.role };
}

export async function verifyAdminSessionCookie(cookie: string | undefined): Promise<AdminSession | null> {
  if (!cookie) return null;
  try {
    const decoded = await getAdminAuth().verifySessionCookie(cookie, true);
    if (!decoded.uid || !decoded.email || decoded.email_verified !== true) return null;

    const admin = await getAdminDb().collection('administrators').doc(decoded.uid).get();
    const data = admin.data();
    if (!admin.exists || data?.active !== true || (data.role !== 'owner' && data.role !== 'admin')) {
      return null;
    }

    return { uid: decoded.uid, email: decoded.email, role: data.role };
  } catch {
    return null;
  }
}
