'use client';
import { useRouter } from 'next/navigation';
export default function Act({ url, body, label, cls = 'btn' }) {
  const r = useRouter();
  return <button className={cls} onClick={async () => { await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); r.refresh(); }}>{label}</button>;
}
