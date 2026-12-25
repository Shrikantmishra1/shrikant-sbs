import fs from 'fs';
import { read, sign } from '../../../lib/db';
export async function GET(req) {
  const q = new URL(req.url).searchParams;
  const o = q.get('o'), i = q.get('i');
  const order = read().orders.find((x) => x.id === o && x.paid && x.items.includes(i));
  if (!order || q.get('t') !== sign(o + i)) return new Response('Not allowed', { status: 403 });
  const f = `data/files/${i}.pdf`;
  if (!fs.existsSync(f)) return new Response('PDF not uploaded yet. Please contact us.', { status: 404 });
  return new Response(fs.readFileSync(f), { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="${i}.pdf"` } });
}
