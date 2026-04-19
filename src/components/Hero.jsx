import { useState, useEffect } from 'react'
import headshotImg from '../assets/headshot.webp'

const PortraitFrame = () => {
  return (
    <div style={{ position: 'relative', aspectRatio: '4 / 5' }}>
      {/* Gold frame offset */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: 20, left: 20, right: -20, bottom: -20,
        border: '1px solid var(--gold)',
        borderRadius: 2,
        pointerEvents: 'none',
      }} />
      {/* Corner ornaments */}
      {[
        { top: 14, left: -6 },
        { top: 14, right: -6, transform: 'scaleX(-1)' },
        { bottom: -26, left: -6, transform: 'scaleY(-1)' },
        { bottom: -26, right: -6, transform: 'scale(-1,-1)' },
      ].map((pos, i) => (
        <svg key={i} width="20" height="20" viewBox="0 0 20 20" style={{ position: 'absolute', ...pos, color: 'var(--gold)' }}>
          <path d="M0 0 L20 0 L20 1 L1 1 L1 20 L0 20 Z" fill="currentColor" />
        </svg>
      ))}

      {/* The photo */}
      <div style={{
        position: 'relative',
        width: '100%', height: '100%',
        overflow: 'hidden',
        background: 'var(--ink)',
        borderRadius: 2,
        boxShadow: '0 40px 80px rgba(14,13,11,0.18), 0 8px 20px rgba(14,13,11,0.08)',
      }}>
        <img
          src={headshotImg}
          alt="Haoran Deng, tenor"
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
            filter: 'grayscale(0.15) contrast(1.05) brightness(0.98) sepia(0.08)',
          }}
        />
        {/* Dark vignette */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 50%, rgba(14,13,11,0.25) 100%)',
          pointerEvents: 'none',
        }} />
        {/* Bottom caption band */}
        <div style={{
          position: 'absolute', left: 0, right: 0, bottom: 0,
          padding: '32px 24px 20px',
          background: 'linear-gradient(to top, rgba(14,13,11,0.9), transparent)',
          color: 'var(--ivory)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
        }}>
          <div>
            <div className="eyebrow" style={{ color: 'var(--gold-soft)', marginBottom: 4 }}>Photograph</div>
            <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 14 }}>New York, 2026</div>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 14, color: 'var(--gold-soft)' }}>
            plate i.
          </div>
        </div>
      </div>
    </div>
  );
};

const Hero = () => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="top" style={{
      position: 'relative',
      minHeight: '100vh',
      paddingTop: 120,
      paddingBottom: 80,
      overflow: 'hidden',
      background: 'var(--ivory)',
    }}>
      {/* Ambient background texture */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 80% 20%, rgba(176,136,64,0.08) 0%, transparent 55%), radial-gradient(ellipse at 10% 80%, rgba(107,31,35,0.04) 0%, transparent 50%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative' }}>
        {/* Masthead meta */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          paddingBottom: 32, marginBottom: 48,
          borderBottom: '1px solid var(--ink-15)',
          opacity: loaded ? 1 : 0, transition: 'opacity 1200ms var(--ease)',
        }} className="hero-masthead">
          <span className="eyebrow">MMXXVI · New York City</span>
          <span className="eyebrow">Portfolio No 01</span>
          <span className="eyebrow">Lyric Tenor</span>
        </div>

        <div className="hero-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 1fr',
          gap: 64,
          alignItems: 'center',
        }}>
          {/* LEFT — Type */}
          <div>
            <div className="reveal in" style={{ marginBottom: 32, transitionDelay: '200ms' }}>
              <div className="eyebrow" style={{ marginBottom: 24 }}>
                <span style={{ color: 'var(--gold)' }}>&#9670;</span> &nbsp; Tenor &nbsp;&middot;&nbsp; The Juilliard School
              </div>
            </div>

            <h1 className="display hero-title reveal in" style={{
              fontSize: 'clamp(56px, 9vw, 136px)',
              marginBottom: 40,
              transitionDelay: '400ms',
              color: 'var(--ink)',
            }}>
              Haoran<br/>
              <span style={{ display: 'inline-block', position: 'relative' }}>
                Deng
                <span style={{
                  position: 'absolute',
                  left: '100%',
                  bottom: '0.15em',
                  marginLeft: '0.15em',
                  width: '0.4em',
                  height: '0.4em',
                  borderRadius: '50%',
                  background: 'var(--gold)',
                  display: 'inline-block',
                }} />
              </span>
            </h1>

            <div className="reveal in" style={{ transitionDelay: '600ms', maxWidth: 520 }}>
              <p className="body-text" style={{ fontSize: 20, fontStyle: 'italic', fontFamily: 'var(--font-display)', color: 'var(--ink)', marginBottom: 16, lineHeight: 1.45 }}>
                "A voice shaped by <span style={{ color: 'var(--gold-deep)' }}>conservatory</span> rigor &mdash; an instrument prepared for the stage."
              </p>
              <p className="body-text" style={{ fontSize: 16, marginBottom: 48 }}>
                Lyric tenor in his graduate year at The Juilliard School. Repertoire spanning bel canto, French lyric, and early twentieth-century art song. Winner of the 2025 Marilyn Horne Song Competition.
              </p>
            </div>

            <div className="reveal in hero-ctas" style={{
              display: 'flex', flexWrap: 'wrap', gap: 16,
              transitionDelay: '800ms',
            }}>
              <a href="#performances" className="btn btn-solid">
                Watch Performance <span className="arrow">&rarr;</span>
              </a>
              <a href="mailto:haoran.deng@juilliard.edu?subject=R%C3%A9sum%C3%A9%20request" className="btn btn-ghost">
                Download R&eacute;sum&eacute;
              </a>
              <a href="#contact" className="btn btn-ghost">
                Contact
              </a>
            </div>
          </div>

          {/* RIGHT — Portrait */}
          <div className="reveal in hero-portrait-wrap" style={{ transitionDelay: '500ms', position: 'relative' }}>
            <PortraitFrame />
          </div>
        </div>

        {/* Footer strip — marquee of facts */}
        <div className="hero-marquee" style={{
          marginTop: 96,
          paddingTop: 32,
          borderTop: '1px solid var(--ink-15)',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 32,
        }}>
          {[
            { k: 'VOICE TYPE', v: 'Lyric Tenor', sub: 'C3 – D\u266D5' },
            { k: 'CURRENT', v: 'M.M. Candidate', sub: 'Juilliard · 2026' },
            { k: 'LANGUAGES', v: 'IT · FR · DE', sub: 'EN · Mandarin' },
            { k: 'RECENT', v: 'Tamino', sub: 'Die Zauberfl\u00F6te' },
          ].map((f, i) => (
            <div key={i}>
              <div className="eyebrow" style={{ marginBottom: 10 }}>{f.k}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 26, fontWeight: 400, color: 'var(--ink)', marginBottom: 4 }}>
                {f.v}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-50)', letterSpacing: '0.05em' }}>{f.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .hero-portrait-wrap { order: -1; max-width: 440px; margin: 0 auto; width: 100%; }
          .hero-masthead { flex-wrap: wrap; gap: 12px; }
          .hero-marquee { grid-template-columns: repeat(2, 1fr) !important; gap: 24px !important; margin-top: 64px !important; }
          .hero-ctas { gap: 10px !important; }
          .hero-ctas .btn { padding: 14px 22px; font-size: 10px; }
        }
        @media (max-width: 480px) {
          .hero-marquee { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default Hero
