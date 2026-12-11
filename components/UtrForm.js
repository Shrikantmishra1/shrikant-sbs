'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
export default function UtrForm({ id }) {
  const [utr, setUtr] = useState(''), [shot, setShot] = useState(''), [msg, setMsg] = useState(''), r = useRouter();
  async function up(e) {
    setMsg('Uploading screenshot…'); const d = new FormData(); d.append('file', e.target.files[0]);
    const j = await (await fetch('/api/upload', { method: 'POST', body: d })).json();
    if (j.url) { setShot(j.url); setMsg('Screenshot uploaded ✓'); } else setMsg(j.error);
  }
  async function go(e) {
    e.preventDefault();
    const res = await fetch('/api/payment/submit', { method: 'POST', body: JSON.stringify({ listingId: id, utr, screenshot_url: shot }) });
    if (res.ok) { r.push('/dashboard'); r.refresh(); } else setMsg((await res.json()).error);
  }
  return <form onSubmit={go}><input placeholder="12-digit UTR / UPI Ref No." inputMode="numeric" maxLength={12} required value={utr} onChange={(e) => setUtr(e.target.value.replace(/\D/g, ''))} />
    <label className="m">Payment screenshot (optional)<input type="file" accept="image/*" onChange={up} /></label><p className="m">{msg}</p>
    <button className="btn">I have paid – submit for verification</button></form>;
}
