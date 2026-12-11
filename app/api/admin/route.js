import { sql } from '@/lib/db';
import { requireRole, no } from '@/lib/auth';
export async function POST(req) {
  if (!(await requireRole(['admin', 'superadmin']))) return no(403, 'Forbidden');
  const { id, status } = await req.json();
  if (status === 'approved') {
    await sql`update payments set status='verified' where listing_id=${id} and status='submitted'`;
    await sql`update listings set status='approved' where id=${id} and status='pending_review'`;
  } else if (status === 'rejected') {
    await sql`update payments set status='rejected' where listing_id=${id} and status='submitted'`;
    await sql`update listings set status=case when status='pending_review' then 'pending_payment' else 'rejected' end where id=${id} and status in ('pending_review','approved')`;
  } else return no(400, 'Bad status');
  return Response.json({ ok: 1 });
}
