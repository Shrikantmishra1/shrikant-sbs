import { sql } from '@/lib/db';
import { login, no } from '@/lib/auth';
import { cookies } from 'next/headers';
import bcrypt from 'bcryptjs';
export async function POST(req, { params }) {
  const b = await req.json();
  if (params.action === 'logout') { cookies().delete('token'); return Response.json({ ok: 1 }); }
  const email = (b.email || '').toLowerCase().trim();
  if (params.action === 'register') {
    if (!email || (b.password || '').length < 6) return no(400, 'Email and 6+ char password required');
    try {
      const [u] = await sql`insert into users(name,email,password) values(${b.name || ''},${email},${await bcrypt.hash(b.password, 10)}) returning id,role,name`;
      await login(u); return Response.json({ ok: 1 });
    } catch { return no(400, 'Email already registered'); }
  }
  const [u] = await sql`select * from users where email=${email}`;
  if (!u || !(await bcrypt.compare(b.password || '', u.password))) return no(401, 'Wrong email or password');
  await login(u); return Response.json({ ok: 1 });
}
