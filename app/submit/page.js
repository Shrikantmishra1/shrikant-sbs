'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CATS } from '@/lib/cats';
export default function Submit() {
  const [f, setF] = useState({ category: CATS[0] }), [msg, setMsg] = useState(''), r = useRouter();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  async function up(e) {
    setMsg('Uploading…'); const d = new FormData(); d.append('file', e.target.files[0]);
    const res = await fetch('/api/upload', { method: 'POST', body: d });
    if (res.status === 401) return r.push('/login');
    const j = await res.json(); if (j.url) { setF({ ...f, logo_url: j.url }); setMsg('Logo uploaded ✓'); } else setMsg(j.error);
  }
  async function go(e) {
    e.preventDefault();
    const res = await fetch('/api/listings', { method: 'POST', body: JSON.stringify(f) });
    if (res.status === 401) return r.push('/login');
    res.ok ? r.push('/dashboard') : setMsg((await res.json()).error);
  }
  return <form className="form card" onSubmit={go}><h2>List your startup</h2>
    <input placeholder="Business name" required onChange={set('name')} />
    <select onChange={set('category')}>{CATS.map((x) => <option key={x}>{x}</option>)}</select>
    <textarea rows={5} placeholder="Description" required onChange={set('description')} />
    <input placeholder="Website (https://…)" onChange={set('website')} /><input placeholder="Phone" onChange={set('phone')} /><input placeholder="City" onChange={set('city')} />
    <label className="m">Logo (image, max 4MB)<input type="file" accept="image/*" onChange={up} /></label><p className="m">{msg}</p>
    <button className="btn">Save &amp; continue to payment</button></form>;
}
