import { sql } from '@/lib/db';
import { getUser, no } from '@/lib/auth';
export async function POST(req) {
  const u = await getUser(); if (!u) return no();
  const { listingId, utr, screenshot_url } = await req.json();
  if (!/^\d{12}$/.test(utr || '')) return no(400, 'Enter the 12-digit UTR / UPI reference number');
  const [l] = await sql`select id from listings where id=${listingId} and user_id=${u.id} and status='pending_payment'`;
  if (!l) return no(404, 'Listing not found');
  const [{ value }] = await sql`select value from settings where key='price'`;
  try {
    await sql`insert into payments(listing_id,user_id,amount,utr,screenshot_url,status) values(${l.id},${u.id},${+value},${utr},${screenshot_url || ''},'submitted')`;
  } catch { return no(400, 'This UTR was already used'); }
  await sql`update listings set status='pending_review' where id=${l.id}`;
  return Response.json({ ok: 1 });
}
