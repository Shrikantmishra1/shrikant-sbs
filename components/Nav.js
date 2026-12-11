import Link from 'next/link';
import { getUser } from '@/lib/auth';
import Act from './Act';
export default async function Nav() {
  const u = await getUser();
  return <header><div className="wrap bar"><Link href="/" className="logo">Shrikant SBS <span>Business Listing</span></Link>
    <nav><Link href="/">Browse</Link><Link href="/submit">List Your Startup</Link>
      {u ? <>{['admin', 'superadmin'].includes(u.role) && <Link href="/admin">Admin</Link>}{u.role === 'superadmin' && <Link href="/superadmin">Super Admin</Link>}
        <Link href="/dashboard">Dashboard</Link><Act url="/api/auth/logout" body={{}} label="Logout" cls="link" /></> : <Link href="/login">Login</Link>}</nav></div></header>;
}
