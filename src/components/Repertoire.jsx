import { useState } from 'react'

const REPERTOIRE = {
  opera: {
    title: 'Operatic Roles',
    sub: 'Performed & in preparation',
    items: [
      { role: 'Tamino', work: 'Die Zauberfl\u00F6te', composer: 'W. A. Mozart', year: '2025', status: 'Performed', venue: 'Juilliard Opera' },
      { role: 'Ferrando', work: 'Cos\u00EC fan tutte', composer: 'W. A. Mozart', year: '2024', status: 'Performed', venue: 'Juilliard Opera' },
      { role: 'Don Ottavio', work: 'Don Giovanni', composer: 'W. A. Mozart', year: '2024', status: 'Scenes', venue: 'Juilliard Studio' },
      { role: 'Nemorino', work: "L'Elisir d'Amore", composer: 'G. Donizetti', year: '2023', status: 'Performed', venue: 'Music Academy of the West' },
      { role: 'Ernesto', work: 'Don Pasquale', composer: 'G. Donizetti', year: '2026', status: 'In preparation', venue: '\u2014' },
      { role: 'Lenski', work: 'Eugene Onegin', composer: 'P. Tchaikovsky', year: '2026', status: 'Role study', venue: '\u2014' },
      { role: 'Rodolfo', work: 'La Boh\u00E8me', composer: 'G. Puccini', year: '\u2014', status: 'In preparation', venue: '\u2014' },
      { role: 'Des Grieux', work: 'Manon', composer: 'J. Massenet', year: '\u2014', status: 'Role study', venue: '\u2014' },
    ],
  },
  concert: {
    title: 'Oratorio & Concert',
    sub: 'Tenor soloist',
    items: [
      { role: 'Evangelist', work: 'St. Matthew Passion', composer: 'J. S. Bach', year: '2025' },
      { role: 'Tenor soloist', work: 'Messiah', composer: 'G. F. Handel', year: '2024' },
      { role: 'Tenor soloist', work: 'Missa Solemnis', composer: 'L. van Beethoven', year: '2025' },
      { role: 'Tenor soloist', work: 'Das Lied von der Erde', composer: 'G. Mahler', year: '2026' },
      { role: 'Tenor soloist', work: 'Les Illuminations', composer: 'B. Britten', year: '2024' },
    ],
  },
  song: {
    title: 'Art Song & M\u00E9lodie',
    sub: 'Recital repertoire',
    items: [
      { role: 'Dichterliebe', work: '', composer: 'R. Schumann', year: '' },
      { role: 'Die sch\u00F6ne M\u00FCllerin', work: '', composer: 'F. Schubert', year: '' },
      { role: 'Po\u00E8mes pour Mi', work: '', composer: 'O. Messiaen', year: '' },
      { role: 'Chansons de Bilitis', work: '', composer: 'C. Debussy', year: '' },
      { role: 'Winter Words', work: '', composer: 'B. Britten', year: '' },
      { role: 'Selected Tang dynasty settings', work: '', composer: 'Bright Sheng', year: '' },
    ],
  },
};

const RepRow = ({ item, idx, type }) => {
  const [hover, setHover] = useState(false);
  return (
    <div
      className="rep-row"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'grid',
        gridTemplateColumns: type === 'song' ? '40px 2fr 1.5fr 1fr' : '40px 1.3fr 1.6fr 1.2fr 0.8fr 1fr',
        gap: 24,
        padding: '28px 0',
        borderBottom: '1px solid var(--ink-15)',
        alignItems: 'baseline',
        cursor: 'default',
        transition: 'background 300ms var(--ease)',
        background: hover ? 'rgba(176,136,64,0.04)' : 'transparent',
        paddingLeft: hover ? 16 : 0,
        paddingRight: hover ? 16 : 0,
      }}
    >
      <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 14, color: 'var(--gold-deep)' }}>
        {String(idx + 1).padStart(2, '0')}
      </div>

      <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 24, color: 'var(--ink)', fontWeight: 400 }}>
        {item.role}
      </div>

      {type !== 'song' && (
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--ink-70)', fontStyle: 'italic' }}>
          {item.work}
        </div>
      )}

      <div style={{ fontSize: 14, color: 'var(--ink-70)', fontFamily: 'var(--font-serif)' }}>
        {item.composer}
      </div>

      {type !== 'song' && (
        <>
          <div className="rep-year" style={{ fontSize: 13, color: 'var(--ink-50)', fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
            {item.year}
          </div>
          <div className="rep-status">
            {item.status && (
              <span style={{
                fontSize: 10,
                textTransform: 'uppercase',
                letterSpacing: '0.18em',
                padding: '5px 12px',
                borderRadius: 999,
                background: item.status === 'Performed' ? 'var(--ink)' : item.status === 'In preparation' ? 'var(--gold-glow)' : 'transparent',
                color: item.status === 'Performed' ? 'var(--ivory)' : 'var(--gold-deep)',
                border: item.status === 'Performed' ? 'none' : '1px solid var(--gold)',
              }}>
                {item.status}
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
};

const Repertoire = () => {
  const [tab, setTab] = useState('opera');
  const cat = REPERTOIRE[tab];

  return (
    <section id="repertoire" style={{ padding: '140px 0', background: 'var(--ivory)' }}>
      <div className="container">
        <div className="rep-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64, flexWrap: 'wrap', gap: 24 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 20 }}>II &middot; The Book of Roles</div>
            <h2 className="display" style={{ fontSize: 'clamp(40px, 5vw, 72px)', color: 'var(--ink)' }}>
              Repertoire<span style={{ color: 'var(--gold-deep)' }}>.</span>
            </h2>
          </div>
          <div style={{ maxWidth: 360, fontSize: 15, color: 'var(--ink-70)', lineHeight: 1.65, fontFamily: 'var(--font-serif)' }}>
            A living ledger of roles performed, prepared, and in active study. Available scores and full aria list provided on request.
          </div>
        </div>

        {/* Tabs */}
        <div className="rep-tabs" style={{ display: 'flex', gap: 32, borderBottom: '1px solid var(--ink-15)', marginBottom: 48, flexWrap: 'wrap' }}>
          {Object.entries(REPERTOIRE).map(([key, r]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              style={{
                padding: '16px 0',
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: 22,
                fontWeight: 400,
                color: tab === key ? 'var(--ink)' : 'var(--ink-50)',
                borderBottom: tab === key ? '2px solid var(--gold)' : '2px solid transparent',
                marginBottom: -1,
                transition: 'all 300ms var(--ease)',
              }}
            >
              {r.title} <span style={{ fontSize: 13, color: tab === key ? 'var(--gold-deep)' : 'var(--ink-30)', fontStyle: 'normal', fontFamily: 'var(--font-sans)', marginLeft: 6 }}>{String(r.items.length).padStart(2,'0')}</span>
            </button>
          ))}
        </div>

        {/* Category sub */}
        <div className="eyebrow" style={{ marginBottom: 16, color: 'var(--ink-50)' }}>{cat.sub}</div>

        {/* Table */}
        <div style={{ borderTop: '1px solid var(--ink-15)' }}>
          {cat.items.map((it, i) => (
            <RepRow key={i} item={it} idx={i} type={tab} />
          ))}
        </div>

        <div style={{ marginTop: 48, fontSize: 13, color: 'var(--ink-50)', fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
          Complete repertoire list &amp; score excerpts available via <a href="#contact" style={{ color: 'var(--gold-deep)', borderBottom: '1px solid var(--gold)' }}>direct inquiry</a>.
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .rep-row { grid-template-columns: 1fr !important; gap: 6px !important; padding: 20px 0 !important; }
          .rep-row .rep-year { display: none; }
          .rep-row .rep-status { font-size: 10px; }
        }
      `}</style>
    </section>
  );
};

export default Repertoire
