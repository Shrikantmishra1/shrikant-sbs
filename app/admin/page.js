import fs from 'fs';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { read, write, sign } from '../../lib/db';
export const dynamic = 'force-dynamic';

const authed = async () => (await cookies()).get('admin')?.value === sign('admin:' + process.env.ADMIN_PASSWORD);
async function login(f) {
  'use server';
  const p = process.env.ADMIN_PASSWORD;
  if (p && f.get('password') === p) (await cookies()).set('admin', sign('admin:' + p), { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', maxAge: 28800 });
  revalidatePath('/admin');
}
async function save(f) {
  'use server';
  if (!(await authed())) return;
  const db = read();
  const title = String(f.get('title')).trim();
  const id = f.get('id') || title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();
  if (!/^[a-z0-9-]+$/.test(id)) return;
  const item = { id, title, price: Math.max(1, Math.round(+f.get('price') || 1)), summary: String(f.get('summary')), live: f.get('live') === 'on' };
  const i = db.issues.findIndex((x) => x.id === id);
  i < 0 ? db.issues.unshift(item) : (db.issues[i] = item);
  write(db);
  const pdf = f.get('pdf');
  if (pdf?.size) fs.writeFileSync(`data/files/${id}.pdf`, Buffer.from(await pdf.arrayBuffer()));
  revalidatePath('/admin');
}
async function remove(f) {
  'use server';
  if (!(await authed())) return;
  const db = read();
  db.issues = db.issues.filter((x) => x.id !== f.get('id'));
  write(db);
  revalidatePath('/admin');
}

function Form({ x = {} }) {
  return (
    <form action={save} className="box">
      <input type="hidden" name="id" value={x.id || ''} />
      <input name="title" placeholder="Issue title" defaultValue={x.title} required />
      <input name="price" type="number" min="1" placeholder="Price in ₹" defaultValue={x.price} required />
      <textarea name="summary" placeholder="Summary" defaultValue={x.summary} />
      <label>PDF file <input type="file" name="pdf" accept="application/pdf" /></label>
      <label><input type="checkbox" name="live" defaultChecked={x.live} /> Show on site</label>
      <button className="btn">Save issue</button>
    </form>
  );
}

export default async function Admin() {
  if (!(await authed())) return <main><form action={login} className="box"><h2>Admin sign in</h2><input type="password" name="password" placeholder="Password" required /><button className="btn">Sign in</button></form></main>;
  const { issues, orders } = read();
  const paid = orders.filter((o) => o.paid);
  return (
    <main>
      <h2>Sales: ₹{paid.reduce((s, o) => s + o.total, 0)} from {paid.length} orders</h2>
      <table><tbody>{paid.slice().reverse().map((o) => <tr key={o.id}><td>{o.date.slice(0, 10)}</td><td>{o.email}</td><td>{o.items.join(', ')}</td><td>₹{o.total}</td></tr>)}</tbody></table>
      <h2>New issue</h2><Form />
      <h2>Edit issues</h2>
      {issues.map((x) => <div key={x.id}><Form x={x} /><form action={remove}><input type="hidden" name="id" value={x.id} /><button>Delete {x.title}</button></form></div>)}
    </main>
  );
}
