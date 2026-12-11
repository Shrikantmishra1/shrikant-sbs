import Link from 'next/link';
export default function AdminTabs({ role, active }) {
  return <div className="tabs"><Link href="/admin" className={'tab' + (active === 'admin' ? ' on' : '')}>📋 Listings &amp; Payments</Link>
    {role === 'superadmin' && <Link href="/superadmin" className={'tab' + (active === 'super' ? ' on' : '')}>⚙️ Users &amp; Settings</Link>}
    {role === 'superadmin' && <Link href="/superadmin/seo" className={'tab' + (active === 'seo' ? ' on' : '')}>🔍 SEO</Link>}
    <Link href="/" className="tab">← View site</Link></div>;
}
