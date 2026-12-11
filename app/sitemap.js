import { sql } from '@/lib/db';
import { getSeo } from '@/lib/seo';
import { slugify } from '@/lib/slug';
export const dynamic = 'force-dynamic';
export default async function sitemap() {
  const s = await getSeo(); let rows = [];
  try { rows = await sql`select id,name,created_at from listings where status='approved' order by id desc`; } catch {}
  return [{ url: s.url, changeFrequency: 'daily', priority: 1 }, { url: `${s.url}/submit`, changeFrequency: 'monthly', priority: 0.5 },
    ...rows.map((l) => ({ url: `${s.url}/listing/${slugify(l.name, l.id)}`, lastModified: new Date(l.created_at), changeFrequency: 'weekly', priority: 0.8 }))];
}
