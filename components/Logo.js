export default function Logo({ l, size = 56 }) {
  const s = { width: size, height: size, fontSize: size * 0.42 };
  return l.logo_url ? <img className="lg" style={s} src={l.logo_url} alt={l.name} loading="lazy" /> : <span className="lg ph" style={s}>{(l.name || '?')[0].toUpperCase()}</span>;
}
