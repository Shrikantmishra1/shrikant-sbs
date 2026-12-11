'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
export default function PriceForm({ current }) {
  const [v, setV] = useState(current); const r = useRouter();
  return <div className="row"><input type="number" value={v} onChange={(e) => setV(e.target.value)} />
    <button className="btn" onClick={async () => { await fetch('/api/superadmin', { method: 'POST', body: JSON.stringify({ action: 'price', rupees: v }) }); r.refresh(); }}>Save price (₹)</button></div>;
}
