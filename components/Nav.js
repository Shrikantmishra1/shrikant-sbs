import Link from 'next/link';
import { getUser } from '@/lib/auth';
import Act from './Act';
export default async function Nav() {
  const u = await getUser(), staff = u && ['admin', 'superadmin'].includes(u.role);
  return <header><div className="wrap bar"><Link href="/" className="brand"><b>SBS</b> Listings</Link>
    <input id="mn" type="checkbox" className="tg" /><label htmlFor="mn" className="burger">☰</label>
    <nav><Link href="/">Browse</Link><Link href="/submit" className="btn sm">+ List your startup</Link>
      {u ? <details className="dd"><summary><span className="av">{(u.name || 'U')[0].toUpperCase()}</span><span className="un">{u.name || 'Account'}</span>{staff && <span className="badge b-role">{u.role}</span>}</summary>
        <div className="menu"><Link href="/dashboard">My listings</Link>{staff && <Link href="/admin">Admin panel</Link>}{u.role === 'superadmin' && <Link href="/superadmin">Super admin</Link>}
          <Act url="/api/auth/logout" body={{}} label="Logout" cls="link out" /></div></details> : <Link href="/login" className="btn sm ghost">Login</Link>}</nav></div></header>;
}
