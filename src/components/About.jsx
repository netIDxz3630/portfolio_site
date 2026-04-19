import { Fragment } from 'react'

const About = () => {
  return (
    <section id="about" style={{
      position: 'relative',
      padding: '160px 0 120px',
      background: 'var(--paper)',
      overflow: 'hidden',
    }}>
      <div aria-hidden="true" style={{
        position: 'absolute', top: '-20%', left: '-10%',
        width: 600, height: 600,
        background: 'radial-gradient(circle, rgba(176,136,64,0.08), transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative' }}>
        <div className="about-grid" style={{
          display: 'grid',
          gridTemplateColumns: '0.9fr 1.2fr',
          gap: 96,
          alignItems: 'start',
        }}>
          {/* LEFT — label + pull */}
          <div style={{ position: 'sticky', top: 120 }}>
            <div className="eyebrow" style={{ marginBottom: 24 }}>I &middot; Artistic Statement</div>
            <h2 className="display" style={{ fontSize: 'clamp(44px, 5.5vw, 76px)', color: 'var(--ink)', marginBottom: 0 }}>
              On voice,<br/>
              <span style={{ color: 'var(--gold-deep)' }}>&amp; intention.</span>
            </h2>
            <div className="gold-rule" style={{ marginTop: 32, width: 80 }} />

            <div style={{ marginTop: 48, padding: 24, borderLeft: '1px solid var(--gold)', background: 'transparent' }}>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Voice profile</div>
              <dl style={{ margin: 0, display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '10px 20px', fontSize: 14 }}>
                {[
                  ['Fach', 'Lyric Tenor'],
                  ['Range', 'C3 – D\u266D5'],
                  ['Tessitura', 'Upper middle'],
                  ['Study', 'Juilliard · M.M.'],
                  ['Teacher', 'Sanford Sylvan (in mem.)'],
                ].map(([k, v]) => (
                  <Fragment key={k}>
                    <dt style={{ fontFamily: 'var(--font-sans)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--ink-50)', paddingTop: 2 }}>{k}</dt>
                    <dd style={{ margin: 0, fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 18, color: 'var(--ink)' }}>{v}</dd>
                  </Fragment>
                ))}
              </dl>
            </div>
          </div>

          {/* RIGHT — body */}
          <div>
            <div className="dropcap" style={{
              display: 'grid',
              gridTemplateColumns: 'auto 1fr',
              gap: 24,
              alignItems: 'start',
              marginBottom: 32,
            }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: 'clamp(110px, 14vw, 180px)',
                lineHeight: 0.75,
                color: 'var(--gold-deep)',
                fontWeight: 300,
                marginTop: -4,
              }}>I</div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: 'clamp(26px, 3.2vw, 40px)',
                lineHeight: 1.15,
                color: 'var(--ink)',
                fontWeight: 300,
                alignSelf: 'center',
              }}>
                am a lyric tenor trained in the conservatory tradition, currently completing graduate study at The Juilliard School.
              </div>
            </div>

            <div className="body-text" style={{ fontSize: 18, marginTop: 24, maxWidth: 620 }}>
              <p style={{ marginBottom: 20 }}>
                My work sits at the intersection of <em style={{ color: 'var(--ink)' }}>vocal craft</em> and <em style={{ color: 'var(--ink)' }}>dramatic truth</em>. I approach the voice as both instrument and storyteller &mdash; disciplined in technique, unhurried in interpretation. The repertoire I pursue &mdash; from the Mozart lyric roles through Donizetti, Massenet, and the French <em style={{ color: 'var(--ink)' }}>m&eacute;lodie</em> &mdash; demands clarity of line and trust in silence.
              </p>
              <p style={{ marginBottom: 20 }}>
                Conservatory training has taught me that a role is not a costume but an architecture. I prepare scores slowly, in dialogue with coaches, language specialists, and the text itself. What arrives on stage is the residue of that study &mdash; calm, specific, legible to the back row.
              </p>
              <p>
                I am seeking performance engagements in recital, oratorio, and lyric stage, and am actively preparing applications for doctoral and young-artist programs for the 2026–2027 season.
              </p>
            </div>

            {/* Signature block */}
            <div style={{
              marginTop: 56,
              display: 'flex', alignItems: 'center', gap: 24,
              paddingTop: 32, borderTop: '1px solid var(--ink-15)',
              flexWrap: 'wrap',
            }}>
              <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 32, color: 'var(--ink)', letterSpacing: '0.02em' }}>
                Haoran Deng
              </div>
              <div style={{ flex: 1, minWidth: 200 }}>
                <div className="eyebrow" style={{ marginBottom: 4 }}>Signed</div>
                <div style={{ fontSize: 13, color: 'var(--ink-70)', fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
                  New York &middot; Spring 2026
                </div>
              </div>
              <div style={{ width: 44, height: 44, border: '1px solid var(--gold)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontStyle: 'italic', color: 'var(--gold-deep)', fontSize: 14 }}>
                HD
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .about-grid > div:first-child { position: static !important; }
        }
      `}</style>
    </section>
  );
};

export default About
