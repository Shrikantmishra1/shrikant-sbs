import { sql } from '@/lib/db';
import { getUser, no } from '@/lib/auth';
export async function POST(req) {
  const u = await getUser(); if (!u) return no();
  const b = await req.json();
  if (!b.name || !b.category || !b.description) return no(400, 'Name, category, description required');
  const [l] = await sql`insert into listings(user_id,name,category,description,website,phone,city,logo_url) values(${u.id},${b.name},${b.category},${b.description},${b.website || ''},${b.phone || ''},${b.city || ''},${b.logo_url || ''}) returning id`;
  return Response.json({ id: l.id });
}
