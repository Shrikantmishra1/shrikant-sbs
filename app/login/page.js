'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
export default function Login() {
  const [reg, setReg] = useState(false), [f, setF] = useState({}), [err, setErr] = useState(''), r = useRouter();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  async function go(e) {
    e.preventDefault();
    const res = await fetch('/api/auth/' + (reg ? 'register' : 'login'), { method: 'POST', body: JSON.stringify(f) });
    if (res.ok) { r.push('/dashboard'); r.refresh(); } else setErr((await res.json()).error);
  }
  return <form className="form card" onSubmit={go}><h2>{reg ? 'Create account' : 'Login'}</h2>
    {reg && <input placeholder="Name" onChange={set('name')} />}<input type="email" placeholder="Email" required onChange={set('email')} />
    <input type="password" placeholder="Password" required onChange={set('password')} />{err && <p style={{ color: 'red' }}>{err}</p>}
    <button className="btn">{reg ? 'Register' : 'Login'}</button> <button type="button" className="link" onClick={() => setReg(!reg)}>{reg ? 'Have an account?' : 'New here? Register'}</button></form>;
}
