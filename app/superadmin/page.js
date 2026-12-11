import { redirect } from 'next/navigation';
import { sql } from '@/lib/db';
import { requireRole } from '@/lib/auth';
import Act from '@/components/Act';
import PriceForm from '@/components/PriceForm';
export const dynamic = 'force-dynamic';
export default async function Super() {
  const me = await requireRole(['superadmin']); if (!me) redirect('/login');
  const users = await sql`select id,name,email,role from users order by id`;
  const [{ value }] = await sql`select value from settings where key='price'`;
  const [rev] = await sql`select coalesce(sum(amount),0) t,count(*) n from payments where status='verified'`;
  return <><h1>Super Admin</h1><div className="card"><b>Revenue:</b> ₹{rev.t / 100} from {rev.n} payments<h3>Listing price</h3><PriceForm current={value / 100} /></div>
    <h3>Users &amp; roles</h3><table><tbody>{users.map((u) => <tr key={u.id}><td>{u.name}<br /><span className="m">{u.email}</span></td><td>{u.role}</td>
      <td className="row">{u.id !== me.id && ['user', 'admin'].filter((r) => r !== u.role).map((r) => <Act key={r} url="/api/superadmin" body={{ action: 'role', id: u.id, role: r }} label={`Make ${r}`} cls="btn gray" />)}</td></tr>)}</tbody></table></>;
}
