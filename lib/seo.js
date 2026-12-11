import { sql } from './db';
export async function getSeo() {
  const o = {};
  try { (await sql`select key,value from settings where key like 'seo\_%'`).forEach((x) => (o[x.key.slice(4)] = x.value)); } catch {}
  return {
    title: o.site_title || 'Shrikant SBS – Startup & Business Listing', desc: o.site_desc || 'Discover and list startups and businesses across India.',
    url: (o.site_url || process.env.NEXT_PUBLIC_SITE_URL || 'https://shrikant-sbs.vercel.app').replace(/\/$/, ''),
    og: o.og_image || '', gsc: o.gsc || '', bing: o.bing || '', ga: o.ga_id || '',
  };
}
