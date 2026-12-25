import Store from './store';
import { read } from '../lib/db';
export const dynamic = 'force-dynamic';
const stories = [
  ['World', 'Afghanistan claims retaliatory strikes on North Waziristan', 'afghanistan-retaliatory-airstrikes-pakistan-north-waziristan'],
  ['Defence', 'India’s fighter jet engine: where Kaveri, F414 and AMCA stand', 'india-fighter-jet-engine'],
  ['Politics', '130th Amendment Bill and the 30-day removal rule', '130th-constitution-amendment-bill-2027-explained'],
  ['Tech', 'Wirewalker: the ocean profiler powered by waves', 'wirewalker-wave-powered-ocean-profiler'],
];

export default function Home() {
  return (
    <>
      <nav><b>Shrikant SBS Monthly</b><a href="#inside">Inside</a><a href="https://shrikant.sbs">Free news</a><a className="btn" href="#buy">Buy issue</a></nav>
      <header>
        <div>
          <h1>A whole month of news, in one sitting</h1>
          <p>Politics, world and tech stories from December 2026, explained in simple language.</p>
          <a className="btn light" href="#buy">See the issues</a>
        </div>
        <div className="cover" role="img" aria-label="December 2026 issue cover">
          <span>Shrikant SBS</span><strong>Dec<br />2026</strong><em>The month, explained</em>
        </div>
      </header>
      <main>
        <div className="ticker"><p>{stories.map((s) => s[1]).join('  •  ')}</p></div>
        <section id="inside">
          <h2>Inside this issue</h2>
          {stories.map(([tag, title, slug]) => (
            <a className="row reveal" key={slug} href={`https://shrikant.sbs/blog/${slug}`}><span>{tag}</span><h3>{title}</h3></a>
          ))}
        </section>
        <Store issues={read().issues.filter((x) => x.live)} />
      </main>
      <footer>© 2026 Shrikant SBS, by Shrikant Mishra</footer>
    </>
  );
}
