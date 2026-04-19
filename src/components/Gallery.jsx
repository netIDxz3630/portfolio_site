import { useState } from 'react'
import headshotImg from '../assets/headshot.webp'

const PLATES = [
  { label: 'Plate II', caption: 'Curtain call \u2014 Tamino', place: 'Peter Jay Sharp Theater \u00B7 2025', accent: '#6b1f23', w: 2, h: 3 },
  { label: 'Plate III', caption: 'Recital portrait', place: 'Morse Hall \u00B7 2025', accent: '#1f2a38', w: 1, h: 1 },
  { label: 'Plate IV', caption: 'Ensemble scene \u2014 Cos\u00EC', place: 'Juilliard Opera \u00B7 2024', accent: '#3a2412', w: 2, h: 1 },
  { label: 'Plate V', caption: 'Studio session', place: 'New York \u00B7 2026', accent: '#24261c', w: 1, h: 1 },
  { label: 'Plate VI', caption: 'In rehearsal', place: 'Juilliard \u00B7 2025', accent: '#2b1a1a', w: 1, h: 1 },
  { label: 'Plate VII', caption: 'Bow \u2014 Messiah', place: 'Jordan Hall \u00B7 2024', accent: '#1a1a1a', w: 2, h: 2 },
];

const PlateFallback = ({ accent, label }) => (
  <div style={{
    width: '100%', height: '100%',
    background: `linear-gradient(135deg, ${accent} 0%, #0e0d0b 100%)`,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    position: 'relative',
  }}>
    <div aria-hidden="true" style={{
      position: 'absolute', inset: 0,
      background: 'radial-gradient(ellipse at 50% 30%, rgba(176,136,64,0.18), transparent 60%)',
    }} />
    <div style={{
      fontFamily: 'var(--font-display)', fontStyle: 'italic',
      fontSize: 64, fontWeight: 300,
      color: 'rgba(244,237,224,0.12)',
      letterSpacing: '-0.04em',
      position: 'relative',
    }}>
      {label.replace('Plate ', '')}
    </div>
  </div>
);

const Plate = ({ label, caption, place, accent = '#222', useImage = false }) => {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative',
        width: '100%', height: '100%',
        background: accent,
        overflow: 'hidden',
        borderRadius: 2,
        cursor: 'pointer',
        boxShadow: hover ? '0 30px 60px rgba(14,13,11,0.2)' : '0 10px 30px rgba(14,13,11,0.1)',
        transition: 'all 500ms var(--ease)',
        transform: hover ? 'translateY(-4px)' : 'translateY(0)',
      }}
    >
      {useImage ? (
        <img src={headshotImg} alt={caption}
          style={{
            width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top',
            filter: 'grayscale(0.15) contrast(1.05) sepia(0.1)',
            transform: hover ? 'scale(1.04)' : 'scale(1)',
            transition: 'transform 800ms var(--ease)',
          }} />
      ) : (
        <PlateFallback accent={accent} label={label} />
      )}

      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(14,13,11,0.8) 0%, rgba(14,13,11,0.1) 45%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, color: 'var(--ivory)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 18, marginBottom: 2 }}>{caption}</div>
            <div style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(244,237,224,0.6)' }}>{place}</div>
          </div>
          <div style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 13,
            color: 'var(--gold-soft)',
            padding: '3px 8px',
            border: '1px solid rgba(201,167,104,0.4)',
            borderRadius: 2,
            whiteSpace: 'nowrap',
          }}>{label}</div>
        </div>
      </div>
    </div>
  );
};

const Gallery = () => {
  return (
    <section id="gallery" style={{ padding: '140px 0', background: 'var(--paper)' }}>
      <div className="container">
        <div className="gallery-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56, flexWrap: 'wrap', gap: 24 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 20 }}>VI &middot; Portfolio of plates</div>
            <h2 className="display" style={{ fontSize: 'clamp(40px, 5vw, 72px)', color: 'var(--ink)' }}>
              From the <em style={{ color: 'var(--gold-deep)' }}>stage</em>.
            </h2>
          </div>
          <div style={{ maxWidth: 340, fontSize: 14, color: 'var(--ink-70)', fontFamily: 'var(--font-display)', fontStyle: 'italic', lineHeight: 1.5 }}>
            A small selection of performance and portrait photography. Full press kit &amp; high-resolution files on request.
          </div>
        </div>

        <div className="gallery-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gridAutoRows: '180px',
          gap: 16,
        }}>
          <div style={{ gridColumn: 'span 2', gridRow: 'span 3' }}>
            <Plate
              useImage
              label="Plate I"
              caption="Principal portrait"
              place="New York &middot; 2026"
            />
          </div>
          {PLATES.map((p, i) => (
            <div key={i} style={{ gridColumn: `span ${p.w}`, gridRow: `span ${p.h}` }}>
              <Plate {...p} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .gallery-grid { grid-template-columns: repeat(2, 1fr) !important; grid-auto-rows: 160px !important; }
          .gallery-grid > div:first-child { grid-column: span 2 !important; grid-row: span 2 !important; }
        }
        @media (max-width: 540px) {
          .gallery-grid { grid-auto-rows: 140px !important; }
        }
      `}</style>
    </section>
  );
};

export default Gallery
