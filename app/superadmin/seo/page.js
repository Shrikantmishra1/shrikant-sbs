import { redirect } from 'next/navigation';
import { requireRole } from '@/lib/auth';
import { getSeo } from '@/lib/seo';
import AdminTabs from '@/components/AdminTabs';
import SeoForm from '@/components/SeoForm';
export const dynamic = 'force-dynamic';
export default async function SeoPage() {
  if (!(await requireRole(['superadmin']))) redirect('/login');
  const s = await getSeo();
  return <><h1>SEO settings</h1><AdminTabs role="superadmin" active="seo" />
    <div className="card" style={{ marginBottom: 16 }}><h3>Your SEO files (auto-generated)</h3>
      <p>🗺️ <a href="/sitemap.xml" target="_blank">{s.url}/sitemap.xml</a> – home + every approved listing<br />🤖 <a href="/robots.txt" target="_blank">{s.url}/robots.txt</a> – blocks admin, dashboard, api</p>
      <b>Google Search Console steps</b><ol className="m"><li>Add property → URL prefix → choose “HTML tag”.</li><li>Paste the tag below, click Save.</li><li>Click Verify in Search Console.</li><li>Sitemaps → submit <code>sitemap.xml</code>.</li></ol></div>
    <SeoForm init={{ url: s.url, title: s.title, desc: s.desc, og: s.og, gsc: s.gsc, bing: s.bing, ga: s.ga }} /></>;
}
