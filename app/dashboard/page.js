import Link from 'next/link';
import { redirect } from 'next/navigation';
import { sql } from '@/lib/db';
import { getUser } from '@/lib/auth';
export const dynamic = 'force-dynamic';
const label = { pending_payment: 'payment pending', pending_review: 'payment verifying', approved: 'live', rejected: 'rejected' };
export default async function Dash() {
  const u = await getUser(); if (!u) redirect('/login');
  const rows = await sql`select * from listings where user_id=${u.id} order by id desc`;
  const [{ value }] = await sql`select value from settings where key='price'`;
  return <><h1>My Listings</h1><p className="m">Listing fee: ₹{value / 100} (UPI QR). Your business goes live after admin verifies the payment.</p>
    {rows.map((l) => <div className="card row" key={l.id} style={{ marginBottom: 10, justifyContent: 'space-between' }}><div><b>{l.name}</b> <span className="tag">{label[l.status] || l.status}</span></div>
      {l.status === 'pending_payment' && <Link className="btn" href={`/pay/${l.id}`}>Pay via UPI QR</Link>}</div>)}
    {!rows.length && <p>Nothing yet. <a href="/submit">Add your startup</a>.</p>}</>;
}
