import Link from 'next/link';
import { redirect } from 'next/navigation';
import { sql } from '@/lib/db';
import { getUser } from '@/lib/auth';
import { slugify } from '@/lib/slug';
import Logo from '@/components/Logo';
export const dynamic = 'force-dynamic';
const L = { pending_payment: ['Payment pending', 'b-pend'], pending_review: ['Payment verifying', 'b-pend'], approved: ['Live', 'b-live'], rejected: ['Rejected', 'b-rej'] };
export default async function Dash() {
  const u = await getUser(); if (!u) redirect('/login');
  const rows = await sql`select * from listings where user_id=${u.id} order by id desc`;
  const [{ value }] = await sql`select value from settings where key='price'`;
  return <><div className="row" style={{ justifyContent: 'space-between' }}><h1>My Listings</h1><Link href="/submit" className="btn">+ Add business</Link></div>
    <p className="m">Listing fee ₹{value / 100} via UPI QR. Your business goes live once the payment is verified.</p>
    {rows.map((l) => <div className="card row" key={l.id} style={{ marginBottom: 10, justifyContent: 'space-between' }}>
      <div className="row"><Logo l={l} size={48} /><div><b>{l.name}</b><br /><span className={'badge ' + (L[l.status]?.[1] || '')}>{L[l.status]?.[0] || l.status}</span></div></div>
      {l.status === 'pending_payment' && <Link className="btn" href={`/pay/${l.id}`}>Pay via UPI QR</Link>}
      {l.status === 'approved' && <Link className="btn ghost" href={`/listing/${slugify(l.name, l.id)}`}>View live page</Link>}</div>)}
    {!rows.length && <div className="card">Nothing yet. <Link href="/submit">Add your startup</Link>.</div>}</>;
}
