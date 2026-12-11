import Link from 'next/link';
import { sql } from '@/lib/db';
import { CATS } from '@/lib/cats';
import { slugify } from '@/lib/slug';
import Logo from '@/components/Logo';
export const dynamic = 'force-dynamic';
export const metadata = { alternates: { canonical: '/' } };
export default async function Home({ searchParams }) {
  const sq = searchParams.q || '', q = `%${sq}%`, cat = searchParams.cat || '';
  const rows = await sql`select * from listings where status='approved' and (name ilike ${q} or description ilike ${q} or city ilike ${q}) and category ilike ${cat || '%'} order by id desc`;
  return <>
    <section className="hero"><h1>Find &amp; list startups across India</h1><p>Discover verified businesses, or get your own startup in front of customers.</p>
      <form><input name="q" placeholder="Search by name, city or keyword…" defaultValue={sq} />{cat && <input type="hidden" name="cat" value={cat} />}<button className="btn">Search</button></form></section>
    <div className="chips"><Link href="/" className={'chip' + (!cat ? ' on' : '')}>All</Link>{CATS.map((c) => <Link key={c} href={`/?cat=${c}`} className={'chip' + (cat === c ? ' on' : '')}>{c}</Link>)}</div>
    <p className="m">{rows.length} business{rows.length !== 1 && 'es'} found</p>
    <div className="grid">{rows.map((l) => <Link key={l.id} href={`/listing/${slugify(l.name, l.id)}`} className="lcard">
      <div className="top"><Logo l={l} size={56} /><div><h3>{l.name}</h3><span className="tag">{l.category}</span></div></div>
      <p className="clamp">{l.description}</p>{l.city && <span className="m">📍 {l.city}</span>}<span className="more">View details →</span></Link>)}</div>
    {!rows.length && <div className="card" style={{ textAlign: 'center' }}><h3>No listings yet</h3><p className="m">Be the first to list your startup.</p><Link href="/submit" className="btn">+ List your startup</Link></div>}</>;
}
