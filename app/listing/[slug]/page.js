import Link from 'next/link';
import { notFound } from 'next/navigation';
import { sql } from '@/lib/db';
import { slugify, idFromSlug, url } from '@/lib/slug';
import Logo from '@/components/Logo';
export const dynamic = 'force-dynamic';
async function get(s) { const id = idFromSlug(s); if (!id) return null; const [l] = await sql`select * from listings where id=${id} and status='approved'`; return l || null; }
export async function generateMetadata({ params }) {
  const l = await get(params.slug); if (!l) return {};
  return { title: `${l.name} – ${l.category}${l.city ? ' in ' + l.city : ''} | Shrikant SBS`, description: l.description.slice(0, 155), alternates: { canonical: `/listing/${slugify(l.name, l.id)}` }, openGraph: { images: l.logo_url ? [l.logo_url] : [] } };
}
export default async function Listing({ params }) {
  const l = await get(params.slug); if (!l) notFound();
  const rel = await sql`select * from listings where status='approved' and category=${l.category} and id<>${l.id} order by id desc limit 3`;
  const ld = { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: l.name, description: l.description.slice(0, 300), image: l.logo_url || undefined, telephone: l.phone || undefined,
    address: l.city ? { '@type': 'PostalAddress', addressLocality: l.city, addressCountry: 'IN' } : undefined, sameAs: l.website ? [url(l.website)] : undefined };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
    <div className="crumb"><Link href="/">Home</Link> › <Link href={`/?cat=${l.category}`}>{l.category}</Link> › {l.name}</div>
    <div className="banner" /><div className="head"><Logo l={l} size={88} /><h1>{l.name}</h1>
      <div className="tags"><span className="tag">{l.category}</span>{l.city && <span className="tag">📍 {l.city}</span>}<span className="badge b-live">✓ Verified</span></div></div>
    <div className="dgrid"><div className="card"><h2>About {l.name}</h2><p className="about">{l.description}</p></div>
      <aside className="card side"><h3>Contact &amp; details</h3>
        <div className="row2"><span className="m">Category</span><b>{l.category}</b></div>{l.city && <div className="row2"><span className="m">City</span><b>{l.city}</b></div>}
        {l.phone && <div className="row2"><span className="m">Phone</span><b>{l.phone}</b></div>}
        {l.website && <a className="btn full" href={url(l.website)} target="_blank" rel="nofollow noopener">🌐 Visit website</a>}
        {l.phone && <a className="btn ghost full" href={`tel:${l.phone}`}>📞 Call now</a>}</aside></div>
    {rel.length > 0 && <><h2 style={{ margin: '24px 0 12px' }}>More in {l.category}</h2><div className="grid">{rel.map((r) => <Link key={r.id} href={`/listing/${slugify(r.name, r.id)}`} className="lcard">
      <div className="top"><Logo l={r} size={48} /><h3>{r.name}</h3></div><p className="clamp">{r.description}</p></Link>)}</div></>}</>;
}
