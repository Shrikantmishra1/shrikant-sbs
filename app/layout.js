import './globals.css';
import Nav from '@/components/Nav';
export const metadata = { title: 'Shrikant SBS - Startup Business Listing', description: 'Discover and list startups and businesses.' };
export const viewport = { themeColor: '#2563eb' };
export default function Root({ children }) {
  return <html lang="en"><body><Nav /><main className="wrap">{children}</main><footer><div className="wrap">© 2026 Shrikant SBS · <a href="https://shrikant.sbs">News</a></div></footer></body></html>;
}
