import { ghUpload } from '@/lib/github';
import { getUser, no } from '@/lib/auth';
export async function POST(req) {
  if (!(await getUser())) return no();
  const f = (await req.formData()).get('file');
  if (!f || !f.type?.startsWith('image/') || f.size > 4e6) return no(400, 'Image up to 4MB only');
  try {
    const url = await ghUpload(`uploads/${Date.now()}-${f.name.replace(/[^\w.]/g, '_')}`, Buffer.from(await f.arrayBuffer()));
    return Response.json({ url });
  } catch (e) { return no(500, 'Upload failed'); }
}
