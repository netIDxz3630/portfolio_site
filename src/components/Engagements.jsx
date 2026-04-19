import { useState } from 'react'

const ENGAGEMENTS = [
  { date: 'May 12, 2026', city: 'New York, NY', venue: 'Alice Tully Hall', event: 'Juilliard Vocal Arts Graduation Recital', role: 'Solo recitalist', status: 'Confirmed' },
  { date: 'June 04, 2026', city: 'New York, NY', venue: 'Peter Jay Sharp Theater', event: "Don Pasquale \u2014 Donizetti", role: 'Ernesto', status: 'Confirmed' },
  { date: 'July 18, 2026', city: 'Santa Barbara, CA', venue: 'Music Academy of the West', event: "Summer Fellows Concert", role: 'Tenor soloist', status: 'Confirmed' },
  { date: 'Sep 22, 2026', city: 'Boston, MA', venue: 'Jordan Hall', event: "Bach: St. Matthew Passion", role: 'Evangelist', status: 'Pending' },
  { date: 'Nov 2026', city: 'TBA \u2014 Europe', venue: '\u2014', event: 'Young Artist Audition tour', role: '\u2014', status: 'In planning' },
];

const EngRow = ({ e, i }) => {
  const [hover, setHover] = useState(false);
  const [d1, d2] = e.date.includes(',') ? [e.date.split(',')[0], e.date.split(',')[1]?.trim()] : [e.date, ''];

  return (
    <div className="eng-row"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'grid', gridTemplateColumns: '140px 2.2fr 1.4fr 1fr 120px',
        gap: 32, padding: '36px 0', borderBottom: '1px solid var(--ink-15)',
        alignItems: 'baseline',
        paddingLeft: hover ? 12 : 0,
        transition: 'padding 400ms var(--ease)',
      }}>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 20, color: 'var(--ink)' }}>{d1}</div>
        {d2 && <div style={{ fontSize: 12, color: 'var(--ink-50)', marginTop: 2 }}>{d2}</div>}
      </div>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 24, color: 'var(--ink)', marginBottom: 6 }}>{e.event}</div>
        <div style={{ fontSize: 13, color: 'var(--ink-50)', fontFamily: 'var(--font-serif)' }}>{e.role}</div>
      </div>
      <div style={{ fontSize: 14, color: 'var(--ink-70)', fontFamily: 'var(--font-serif)' }}>
        <div style={{ fontStyle: 'italic' }}>{e.venue}</div>
        <div style={{ fontSize: 12, color: 'var(--ink-50)', marginTop: 2 }}>{e.city}</div>
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 14, color: 'var(--gold-deep)' }}>
        {'\u2116'} {String(i + 1).padStart(2, '0')}
      </div>
      <div className="eng-status" style={{ justifySelf: 'flex-end' }}>
        <span style={{
          fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.2em',
          padding: '6px 12px', borderRadius: 999,
          border: e.status === 'Confirmed' ? '1px solid var(--ink)' : '1px solid var(--gold)',
          background: e.status === 'Confirmed' ? 'var(--ink)' : 'transparent',
          color: e.status === 'Confirmed' ? 'var(--ivory)' : 'var(--gold-deep)',
        }}>{e.status}</span>
      </div>
    </div>
  );
};

const Engagements = () => {
  return (
    <section id="engagements" style={{ padding: '140px 0', background: 'var(--paper)' }}>
      <div className="container">
        <div className="eng-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64, flexWrap: 'wrap', gap: 24 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 20 }}>IV &middot; Calendar</div>
            <h2 className="display" style={{ fontSize: 'clamp(40px, 5vw, 72px)', color: 'var(--ink)' }}>
              Upcoming<br/><span style={{ color: 'var(--gold-deep)' }}>engagements.</span>
            </h2>
          </div>
          <div style={{ maxWidth: 340, fontSize: 15, color: 'var(--ink-70)', lineHeight: 1.65, fontFamily: 'var(--font-serif)' }}>
            Confirmed and pending dates for the 2026 season. For presenting opportunities, please inquire directly.
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--ink-15)' }}>
          {ENGAGEMENTS.map((e, i) => <EngRow key={i} e={e} i={i} />)}
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          .eng-row { grid-template-columns: 1fr !important; gap: 6px !important; padding: 28px 0 !important; }
          .eng-row .eng-status { justify-self: flex-start !important; }
        }
      `}</style>
    </section>
  );
};

export default Engagements
