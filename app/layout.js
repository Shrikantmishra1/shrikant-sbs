import './globals.css';
import Script from 'next/script';
import Nav from '@/components/Nav';
import { getSeo } from '@/lib/seo';
export async function generateMetadata() {
  const s = await getSeo();
  return {
    metadataBase: new URL(s.url), title: s.title, description: s.desc,
    verification: { google: s.gsc || undefined, other: s.bing ? { 'msvalidate.01': s.bing } : undefined },
    openGraph: { title: s.title, description: s.desc, url: s.url, siteName: 'Shrikant SBS', type: 'website', images: s.og ? [s.og] : [] },
    twitter: { card: 'summary_large_image' },
  };
}
export const viewport = { themeColor: '#2563eb' };
export default async function Root({ children }) {
  const s = await getSeo();
  return <html lang="en"><body><Nav /><main className="wrap">{children}</main>
    <footer><div className="wrap">© 2026 Shrikant SBS · <a href="https://shrikant.sbs">Read our news</a> · <a href="/submit">List your business</a></div></footer>
    {s.ga && <><Script src={`https://www.googletagmanager.com/gtag/js?id=${s.ga}`} strategy="afterInteractive" />
      <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${s.ga}');`}</Script></>}</body></html>;
}
