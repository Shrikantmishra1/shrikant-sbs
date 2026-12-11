import { notFound } from 'next/navigation';
import { sql } from '@/lib/db';
export const dynamic = 'force-dynamic';
export default async function Listing({ params }) {
  const [l] = await sql`select * from listings where id=${+params.id || 0} and status='approved'`;
  if (!l) notFound();
  return <div className="card">{l.logo_url && <img src={l.logo_url} alt={l.name} />}<h1>{l.name}</h1><span className="tag">{l.category}</span>
    <p>{l.description}</p><p className="m">{l.city} {l.phone && `· ${l.phone}`}</p>{l.website && <a href={l.website} rel="nofollow noopener" target="_blank">Visit website →</a>}</div>;
}
