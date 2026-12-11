import { getSeo } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export default async function robots() {
  const s = await getSeo();
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/superadmin', '/dashboard', '/pay', '/api', '/login'] }], sitemap: `${s.url}/sitemap.xml` };
}
