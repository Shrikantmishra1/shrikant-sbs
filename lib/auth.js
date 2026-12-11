import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
const key = () => new TextEncoder().encode(process.env.AUTH_SECRET);
export async function login(u) {
  const t = await new SignJWT({ id: u.id, role: u.role, name: u.name }).setProtectedHeader({ alg: 'HS256' }).setExpirationTime('7d').sign(key());
  cookies().set('token', t, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 604800 });
}
export async function getUser() {
  const t = cookies().get('token')?.value; if (!t) return null;
  try { return (await jwtVerify(t, key())).payload; } catch { return null; }
}
export async function requireRole(roles) { const u = await getUser(); return u && roles.includes(u.role) ? u : null; }
export const no = (s = 401, m = 'Unauthorized') => Response.json({ error: m }, { status: s });
