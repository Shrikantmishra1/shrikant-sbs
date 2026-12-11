import Link from 'next/link';
import { sql } from '@/lib/db';
import { CATS } from '@/lib/cats';
export const dynamic = 'force-dynamic';
export default async function Home({ searchParams }) {
  const q = `%${searchParams.q || ''}%`, c = searchParams.cat || '%';
  const rows = await sql`select * from listings where status='approved' and (name ilike ${q} or description ilike ${q}) and category ilike ${c} order by id desc`;
  return <><h1>Startup &amp; Business Listings</h1>
    <form className="row"><input name="q" placeholder="Search businesses…" defaultValue={searchParams.q} />
      <select name="cat" defaultValue={searchParams.cat || ''}><option value="">All categories</option>{CATS.map((x) => <option key={x}>{x}</option>)}</select><button className="btn">Search</button></form>
    <div className="grid" style={{ marginTop: 16 }}>{rows.map((l) => <Link key={l.id} href={`/listing/${l.id}`} className="card">
      {l.logo_url && <img src={l.logo_url} alt={l.name} />}<h3>{l.name}</h3><span className="tag">{l.category}</span>
      <p className="m">{l.description.slice(0, 100)}…</p></Link>)}</div>
    {!rows.length && <p className="m">No listings yet.</p>}</>;
}
