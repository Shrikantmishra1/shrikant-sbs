import crypto from 'crypto';
import { read, write, sign } from '../../../lib/db';
export async function POST(req) {
  const b = await req.json();
  const db = read();
  const o = db.orders.find((x) => x.id === b.id);
  const { RAZORPAY_KEY_SECRET: secret, DEMO_MODE, RAZORPAY_KEY_ID: key } = process.env;
  const ok = o && (o.id.startsWith('demo_') ? DEMO_MODE === '1' && !key
    : secret && crypto.createHmac('sha256', secret).update(`${o.id}|${b.payment}`).digest('hex') === b.signature);
  if (!ok) return Response.json({ error: 'Payment not verified.' }, { status: 400 });
  o.paid = true;
  write(db);
  return Response.json({ links: o.items.map((i) => ({ i, url: `/api/download?o=${o.id}&i=${i}&t=${sign(o.id + i)}` })) });
}
