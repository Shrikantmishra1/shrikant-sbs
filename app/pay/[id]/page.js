import { redirect } from 'next/navigation';
import QRCode from 'qrcode';
import { sql } from '@/lib/db';
import { getUser } from '@/lib/auth';
import UtrForm from '@/components/UtrForm';
export const dynamic = 'force-dynamic';
export default async function PayPage({ params }) {
  const u = await getUser(); if (!u) redirect('/login');
  const [l] = await sql`select id,name from listings where id=${+params.id || 0} and user_id=${u.id} and status='pending_payment'`;
  if (!l) redirect('/dashboard');
  const [{ value }] = await sql`select value from settings where key='price'`;
  const amt = (value / 100).toFixed(2);
  const upi = `upi://pay?pa=${process.env.UPI_ID}&pn=${encodeURIComponent(process.env.UPI_NAME || 'Shrikant SBS')}&am=${amt}&cu=INR&tn=${encodeURIComponent('Listing ' + l.id)}`;
  const qr = await QRCode.toDataURL(upi, { width: 320, margin: 2 });
  return <div className="form card"><h2>Pay ₹{amt} for “{l.name}”</h2>
    <p className="m">Scan this QR with any UPI app (GPay, PhonePe, Paytm…). Amount is pre-filled. Then enter the UTR number shown after payment.</p>
    <img src={qr} alt="UPI QR" style={{ width: 260, height: 260, borderRadius: 8, background: '#fff' }} />
    <p className="m">UPI ID: <b>{process.env.UPI_ID}</b></p><UtrForm id={l.id} /></div>;
}
