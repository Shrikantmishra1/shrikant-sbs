'use client';
import { useEffect, useState } from 'react';

export default function Store({ issues }) {
  const [cart, setCart] = useState([]), [open, setOpen] = useState(false);
  const [email, setEmail] = useState(''), [msg, setMsg] = useState(''), [links, setLinks] = useState([]), [busy, setBusy] = useState(false);
  useEffect(() => {
    try { setCart(JSON.parse(localStorage.cart || '[]')); } catch {}
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.remove('hide')));
    els.forEach((e) => { e.classList.add('hide'); io.observe(e); });
    const move = (e) => { document.documentElement.style.setProperty('--x', e.clientX / innerWidth - 0.5); };
    addEventListener('pointermove', move);
    return () => { io.disconnect(); removeEventListener('pointermove', move); };
  }, []);
  const update = (c) => { setCart(c); try { localStorage.cart = JSON.stringify(c); } catch {} };
  const items = issues.filter((x) => cart.includes(x.id));
  const total = items.reduce((s, x) => s + x.price, 0);
  const post = async (url, body) => {
    const r = await fetch(url, { method: 'POST', body: JSON.stringify(body) });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error);
    return d;
  };
  const done = async (body) => {
    try { setLinks((await post('/api/verify', body)).links); update([]); setMsg('Payment done. Download your issues now.'); }
    catch (e) { setMsg(e.message); }
  };
  async function pay(e) {
    e.preventDefault(); setBusy(true); setMsg('');
    try {
      const o = await post('/api/checkout', { email, ids: items.map((x) => x.id) });
      if (o.demo) await done({ id: o.id });
      else {
        if (!window.Razorpay) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://checkout.razorpay.com/v1/checkout.js'; s.onload = ok; s.onerror = () => no(new Error('Could not load payment window.')); document.body.append(s); });
        new window.Razorpay({ key: o.key, order_id: o.id, amount: o.amount, name: 'Shrikant SBS', prefill: { email }, handler: (r) => done({ id: o.id, payment: r.razorpay_payment_id, signature: r.razorpay_signature }) }).open();
      }
    } catch (err) { setMsg(err.message); }
    setBusy(false);
  }
  return (
    <>
      <button className="btn cartbtn" onClick={() => setOpen(!open)}>Cart ({items.length})</button>
      <section id="buy"><h2 className="reveal">Pick your issue</h2><div className="grid">
        {issues.map((x) => <article key={x.id} className="card reveal"><h3>{x.title}</h3><p>{x.summary}</p><b>₹{x.price}</b>
          <button className="btn" onClick={() => { update([...new Set([...cart, x.id])]); setOpen(true); }}>Add to cart</button></article>)}
      </div></section>
      <aside className={open ? 'drawer open' : 'drawer'} inert={!open}>
        <button onClick={() => setOpen(false)}>Close</button><h2>Your cart</h2>
        {!items.length && !links.length && <p>Your cart is empty. Add an issue to continue.</p>}
        {items.map((x) => <p key={x.id}>{x.title}, ₹{x.price} <button onClick={() => update(cart.filter((c) => c !== x.id))}>Remove</button></p>)}
        {items.length > 0 && <form onSubmit={pay}><input type="email" required placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} /><button className="btn" disabled={busy}>Pay ₹{total}</button></form>}
        <p role="status">{msg}</p>
        {links.map((l) => <p key={l.i}><a href={l.url}>Download {l.i}</a></p>)}
      </aside>
    </>
  );
}
