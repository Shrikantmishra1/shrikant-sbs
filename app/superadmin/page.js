import { redirect } from 'next/navigation';
import { sql } from '@/lib/db';
import { requireRole } from '@/lib/auth';
import Act from '@/components/Act';
import PriceForm from '@/components/PriceForm';
import AdminTabs from '@/components/AdminTabs';
export const dynamic = 'force-dynamic';
export default async function Super() {
  const me = await requireRole(['superadmin']); if (!me) redirect('/login');
  const users = await sql`select id,name,email,role from users order by id`;
  const [{ value }] = await sql`select value from settings where key='price'`;
  const [rev] = await sql`select coalesce(sum(amount),0) t,count(*) n from payments where status='verified'`;
  return <><h1>Super admin</h1><AdminTabs role="superadmin" active="super" />
    <div className="stats"><div className="stat"><b>₹{rev.t / 100}</b><span>Revenue (verified)</span></div><div className="stat"><b>{rev.n}</b><span>Paid listings</span></div>
      <div className="stat"><b>{users.length}</b><span>Users</span></div><div className="stat"><b>₹{value / 100}</b><span>Current listing price</span></div></div>
    <div className="card" style={{ marginBottom: 16 }}><h3>Listing price</h3><PriceForm current={value / 100} /></div>
    <h3>Users &amp; roles</h3><div className="tw"><table><thead><tr><th>User</th><th>Role</th><th>Change role</th></tr></thead><tbody>{users.map((u) => <tr key={u.id}>
      <td><b>{u.name || '—'}</b><br /><span className="m">{u.email}</span></td><td><span className={'badge ' + (u.role === 'user' ? 'b-pend' : 'b-role')}>{u.role}</span></td>
      <td className="row">{u.id !== me.id ? ['user', 'admin'].filter((r) => r !== u.role).map((r) => <Act key={r} url="/api/superadmin" body={{ action: 'role', id: u.id, role: r }} label={`Make ${r}`} cls="btn sm gray" />) : <span className="m">You</span>}</td></tr>)}</tbody></table></div></>;
}
