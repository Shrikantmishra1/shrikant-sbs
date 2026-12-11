import { sql } from '@/lib/db';
import { requireRole, no } from '@/lib/auth';
export async function POST(req) {
  const me = await requireRole(['superadmin']); if (!me) return no(403, 'Forbidden');
  const b = await req.json();
  if (b.action === 'role' && ['user', 'admin', 'superadmin'].includes(b.role) && b.id !== me.id) await sql`update users set role=${b.role} where id=${b.id}`;
  else if (b.action === 'price' && +b.rupees >= 1) await sql`update settings set value=${String(Math.round(+b.rupees * 100))} where key='price'`;
  else return no(400, 'Bad request');
  return Response.json({ ok: 1 });
}
