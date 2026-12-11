import { redirect } from 'next/navigation';
import { sql } from '@/lib/db';
import { requireRole } from '@/lib/auth';
import Act from '@/components/Act';
import AdminTabs from '@/components/AdminTabs';
import Logo from '@/components/Logo';
export const dynamic = 'force-dynamic';
export default async function Admin() {
  const me = await requireRole(['admin', 'superadmin']); if (!me) redirect('/login');
  const rows = await sql`select l.*,u.email,p.utr,p.screenshot_url,p.amount from listings l join users u on u.id=l.user_id
    left join lateral (select * from payments where listing_id=l.id order by id desc limit 1) p on true
    where l.status<>'pending_payment' order by (l.status='pending_review') desc,l.id desc`;
  const c = (s) => rows.filter((r) => r.status === s).length;
  return <><h1>Admin panel</h1><AdminTabs role={me.role} active="admin" />
    <div className="stats"><div className="stat"><b>{c('pending_review')}</b><span>Awaiting payment check</span></div><div className="stat"><b>{c('approved')}</b><span>Live listings</span></div><div className="stat"><b>{c('rejected')}</b><span>Delisted</span></div></div>
    <div className="tw"><table><thead><tr><th>Business</th><th>Owner</th><th>Payment</th><th>Status</th><th></th></tr></thead><tbody>
    {rows.map((l) => <tr key={l.id}><td><div className="row"><Logo l={l} size={40} /><div><b>{l.name}</b><br /><span className="m">{l.category} · {l.city}</span></div></div></td><td>{l.email}</td>
      <td>₹{(l.amount || 0) / 100}<br />UTR: <b>{l.utr}</b>{l.screenshot_url && <><br /><a href={l.screenshot_url} target="_blank">Screenshot</a></>}</td><td><span className={'badge ' + (l.status === 'approved' ? 'b-live' : l.status === 'rejected' ? 'b-rej' : 'b-pend')}>{l.status.replace('_', ' ')}</span></td>
      <td className="row">{l.status === 'pending_review' && <Act url="/api/admin" body={{ id: l.id, status: 'approved' }} label="Payment OK – List" />}
        {['pending_review', 'approved'].includes(l.status) && <Act url="/api/admin" body={{ id: l.id, status: 'rejected' }} label={l.status === 'approved' ? 'Delist' : 'Reject'} cls="btn red" />}</td></tr>)}</tbody></table></div></>;
}
