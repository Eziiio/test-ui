import { useEffect, useRef, useState } from 'react';
import { ChevronIcon, GlobeIcon, MoonIcon, SunIcon } from './icons';

const LANGUAGES = [
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'hi', name: 'हिन्दी', dir: 'ltr' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
  { code: 'ur', name: 'اردو', dir: 'rtl' },
];

function hexPoly(cx, cy, r) {
  const points = [];
  for (let i = 0; i < 6; i += 1) {
    const a = (Math.PI / 180) * (60 * i);
    points.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return points.join(' ');
}

function HexField() {
  const W = 1600, H = 1200, R = 16, colStep = R * 1.5, rowStep = R * Math.sqrt(3);
  const polygons = [];
  for (let c = -1; c * colStep < W + R; c += 1) {
    const off = c % 2 ? rowStep / 2 : 0;
    for (let rr = -1; rr * rowStep + off < H + R; rr += 1) {
      polygons.push(<polygon key={`${c}-${rr}`} points={hexPoly(c * colStep, rr * rowStep + off, R)} />);
    }
  }
  return <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice">{polygons}</svg>;
}

function Truck({ className }) {
  return <div className={`ambtruck ${className}`} aria-hidden="true"><svg viewBox="0 0 48 28"><path d="M2 9h24v13H2z" fill="var(--charcoal)" /><path d="M26 13h9l7 5v4H26z" fill="var(--sage)" /><circle cx="10" cy="24" r="3.2" fill="var(--ink)" /><circle cx="34" cy="24" r="3.2" fill="var(--ink)" /></svg></div>;
}

export default function LoginShell({ children, language, onLanguage, dark, onTheme, t }) {
  const [langOpen, setLangOpen] = useState(false);
  const [query, setQuery] = useState('');
  const ref = useRef(null);

  useEffect(() => {
    const close = (event) => { if (ref.current && !ref.current.contains(event.target)) setLangOpen(false); };
    const esc = (event) => { if (event.key === 'Escape') setLangOpen(false); };
    document.addEventListener('click', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('click', close); document.removeEventListener('keydown', esc); };
  }, []);

  const current = LANGUAGES.find((item) => item.code === language) ?? LANGUAGES[0];
  const filtered = LANGUAGES.filter((item) => `${item.code} ${item.name}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className={`app lang-${language} ${dark ? 'dark' : ''}`} dir={current.dir}>
      <div className="login-screen">
        <aside className="login-art" aria-label="About Sahra Platform Control">
          <div className="hexfield" aria-hidden="true"><HexField /></div>
          <div className="bokeh"><i className="b1" /><i className="b2" /></div>
          <div className="brandmark"><div><b>Sahra</b><span>{t('brand.sub')}</span></div></div>
          <div className="pitch">
            <div className="pitch-badges">
              <span className="eyebrow">{t('art.badge')}</span>
              <div className="badge247"><span className="dot" /><svg viewBox="0 0 24 24" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg><span className="txt"><b>24/7</b> Operations</span></div>
            </div>
            <h2>{t('art.h')}</h2>
            <p>{t('art.p')}</p>
            <div className="metrics"><div className="m"><b>12.4k</b><span>{t('art.m1')}</span></div><div className="m"><b>148</b><span>{t('art.m2')}</span></div><div className="m"><b>99.98%</b><span>{t('art.m3')}</span></div></div>
          </div>
          <div className="foot">{t('foot.portal')}</div>
        </aside>

        <div className="login-form-wrap">
          <svg className="formdunes" aria-hidden="true" viewBox="0 0 760 200" preserveAspectRatio="xMidYMax slice">
            <path fill="var(--sand)" opacity=".8" d="M0,140 C110,105 260,148 400,122 C540,96 640,118 760,108 L760,200 L0,200 Z" />
            <path fill="var(--sand-deep)" opacity=".55" d="M0,170 C160,145 300,178 460,158 C580,144 680,160 760,154 L760,200 L0,200 Z" />
            <path fill="var(--dune3)" opacity=".3" d="M0,190 C200,180 400,196 760,188 L760,200 L0,200 Z" />
          </svg>
          <Truck className="t3" /><Truck className="t2" /><Truck className="t1" />

          <nav className="login-tools" aria-label="Page utilities">
            <button className="iconbtn" onClick={onTheme} aria-label="Toggle theme">{dark ? <SunIcon /> : <MoonIcon />}</button>
            <div className="langpick" ref={ref}>
              <button className="langpick-btn" onClick={(e) => { e.stopPropagation(); setLangOpen((v) => !v); }} aria-expanded={langOpen}>
                <GlobeIcon /><span className="cur">{current.code.toUpperCase()}</span><ChevronIcon className="chv" />
              </button>
              <div className={`langpanel ${langOpen ? '' : 'hide'}`}>
                <div className="lp-search"><input placeholder="Search language…" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
                <div className="lp-list">
                  {filtered.map((item) => <button key={item.code} type="button" className={`langopt ${item.code === language ? 'on' : ''}`} onClick={() => { onLanguage(item.code); setLangOpen(false); setQuery(''); }}><span className="lo-tx"><span className="lo-native">{item.name}</span><span className="lo-en">{item.code.toUpperCase()}</span></span>{item.code === language && <svg className="lo-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7" /></svg>}</button>)}
                </div>
              </div>
            </div>
          </nav>

          {children}
          <button className="login-help" onClick={() => window.dispatchEvent(new CustomEvent('sahra:toast', { detail: t('login.help') }))} aria-label="Help">?</button>
        </div>
      </div>
    </div>
  );
}
