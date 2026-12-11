'use client';
import { useState } from 'react';
export default function SeoForm({ init }) {
  const [f, setF] = useState(init), [msg, setMsg] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  async function up(e) {
    setMsg('Uploading…'); const d = new FormData(); d.append('file', e.target.files[0]);
    const j = await (await fetch('/api/upload', { method: 'POST', body: d })).json();
    j.url ? (setF({ ...f, og: j.url }), setMsg('Image uploaded – now click Save')) : setMsg(j.error);
  }
  async function save(e) {
    e.preventDefault(); const r = await fetch('/api/seo', { method: 'POST', body: JSON.stringify(f) });
    setMsg(r.ok ? 'Saved ✓ (live immediately)' : (await r.json()).error);
  }
  const F = (label, k, ph, hint) => <label>{label}<input value={f[k] || ''} onChange={set(k)} placeholder={ph} />{hint && <small className="m">{hint}</small>}</label>;
  return <form className="card form" style={{ maxWidth: 720 }} onSubmit={save}><h3>Site SEO settings</h3>
    {F('Site URL (canonical, sitemap)', 'url', 'https://shrikant-sbs.vercel.app', 'Change this to your custom domain once connected.')}
    {F('Site title (max 70)', 'title', 'Shrikant SBS – Startup & Business Listing')}
    <label>Meta description (max 200)<textarea rows={3} value={f.desc || ''} onChange={set('desc')} /></label>
    {F('Default share image URL (1200×630)', 'og', 'https://…')}<input type="file" accept="image/*" onChange={up} />
    <h3 style={{ marginTop: 16 }}>Verification &amp; analytics</h3>
    {F('Google Search Console – HTML tag', 'gsc', 'Paste the full <meta> tag or just the content value')}
    {F('Bing Webmaster – msvalidate.01', 'bing', 'Paste the full tag or just the content value')}
    {F('Google Analytics 4 ID', 'ga', 'G-XXXXXXXXXX')}
    <button className="btn" style={{ marginTop: 10 }}>Save SEO settings</button> <span className="m">{msg}</span></form>;
}
