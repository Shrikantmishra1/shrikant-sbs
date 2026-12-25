import { read, write } from '../../../lib/db';
export async function POST(req) {
  const { email, ids } = await req.json();
  const db = read();
  const items = db.issues.filter((x) => x.live && ids?.includes(x.id));
  if (!/^\S+@\S+\.\S+$/.test(email) || !items.length) return Response.json({ error: 'Enter a valid email and add an issue.' }, { status: 400 });
  const total = items.reduce((s, x) => s + x.price, 0);
  const { RAZORPAY_KEY_ID: key, RAZORPAY_KEY_SECRET: secret, DEMO_MODE } = process.env;
  const demo = DEMO_MODE === '1' && !key;
  let id = 'demo_' + crypto.randomUUID();
  if (!demo) {
    if (!key || !secret) return Response.json({ error: 'Payments are not set up yet.' }, { status: 503 });
    const r = await fetch('https://api.razorpay.com/v1/orders', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + Buffer.from(`${key}:${secret}`).toString('base64') }, body: JSON.stringify({ amount: total * 100, currency: 'INR' }) });
    if (!r.ok) return Response.json({ error: 'Payment service failed. Try again.' }, { status: 502 });
    id = (await r.json()).id;
  }
  db.orders.push({ id, email, items: items.map((x) => x.id), total, paid: false, date: new Date().toISOString() });
  write(db);
  return Response.json({ id, key, demo, amount: total * 100 });
}
