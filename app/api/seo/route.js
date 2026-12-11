import { sql } from '@/lib/db';
import { requireRole, no } from '@/lib/auth';
const tok = (v = '') => { const m = String(v).match(/content=["']([^"']+)["']/); return (m ? m[1] : String(v)).trim(); };
export async function POST(req) {
  if (!(await requireRole(['superadmin']))) return no(403, 'Forbidden');
  const b = await req.json();
  const v = { site_title: String(b.title || '').trim().slice(0, 70), site_desc: String(b.desc || '').trim().slice(0, 200), og_image: String(b.og || '').trim(),
    gsc: tok(b.gsc), bing: tok(b.bing), ga_id: String(b.ga || '').trim().toUpperCase(), site_url: String(b.url || '').trim().replace(/\/$/, '') };
  if (v.site_url && !/^https:\/\/[\w.-]+(:\d+)?$/.test(v.site_url)) return no(400, 'Site URL must look like https://example.com');
  if (v.ga_id && !/^G-[A-Z0-9]+$/.test(v.ga_id)) return no(400, 'GA ID must look like G-XXXXXXXXXX');
  if ((v.gsc && !/^[\w-]+$/.test(v.gsc)) || (v.bing && !/^[\w-]+$/.test(v.bing))) return no(400, 'Verification value looks invalid');
  if (v.og_image && !/^https:\/\//.test(v.og_image)) return no(400, 'Share image must be an https URL');
  for (const [k, val] of Object.entries(v)) await sql`insert into settings(key,value) values(${'seo_' + k},${val}) on conflict(key) do update set value=excluded.value`;
  return Response.json({ ok: 1 });
}
