import { useState, useEffect } from 'react'

const Monogram = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="19.5" stroke="var(--ink)" strokeWidth="1"/>
    <text x="20" y="26" textAnchor="middle" fontFamily="var(--font-display)" fontStyle="italic" fontSize="16" fontWeight="400" fill="var(--ink)">HD</text>
  </svg>
);

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#about', label: 'About' },
    { href: '#repertoire', label: 'Repertoire' },
    { href: '#performances', label: 'Performances' },
    { href: '#engagements', label: 'Engagements' },
    { href: '#training', label: 'Training' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#contact', label: 'Contact' },
  ];

  const navStyle = {
    position: 'fixed',
    top: 4,
    left: 0,
    right: 0,
    zIndex: 50,
    transition: 'all 400ms var(--ease)',
    background: scrolled ? 'rgba(244, 237, 224, 0.85)' : 'transparent',
    backdropFilter: scrolled ? 'blur(20px)' : 'none',
    WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
    borderBottom: scrolled ? '1px solid var(--ink-08)' : '1px solid transparent',
  };

  return (
    <nav style={navStyle}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: scrolled ? '16px 48px' : '24px 48px', transition: 'padding 400ms var(--ease)' }}>
        <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Monogram />
          <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 400, fontSize: 20, letterSpacing: '-0.01em' }}>
            Haoran Deng
          </span>
        </a>

        <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
          {links.map(l => (
            <a key={l.href} href={l.href} style={{ fontSize: 12, fontWeight: 400, color: 'var(--ink-70)', transition: 'color 300ms', letterSpacing: '0.02em' }}
               onMouseEnter={e => e.currentTarget.style.color = 'var(--gold-deep)'}
               onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-70)'}>
              {l.label}
            </a>
          ))}
        </div>

        <button className="hamburger" onClick={() => setOpen(true)} aria-label="Menu" style={{
          display: 'none', padding: 8, color: 'var(--ink)',
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.2"/></svg>
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div style={{
          position: 'fixed', inset: 0, background: 'var(--ink)', color: 'var(--ivory)', zIndex: 200,
          padding: '32px', display: 'flex', flexDirection: 'column',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 48 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 22 }}>Haoran Deng</span>
            <button onClick={() => setOpen(false)} style={{ color: 'var(--ivory)', padding: 8 }} aria-label="Close">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.2"/></svg>
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
                fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 36, fontWeight: 300, color: 'var(--ivory)',
              }}>
                {l.label}
              </a>
            ))}
          </div>
          <div style={{ marginTop: 'auto', paddingTop: 48, borderTop: '1px solid rgba(244,237,224,0.1)' }}>
            <div className="eyebrow eyebrow-ivory" style={{ marginBottom: 12 }}>Tenor · The Juilliard School</div>
            <a href="mailto:haoran.deng@juilliard.edu" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 18, color: 'var(--gold-soft)' }}>
              haoran.deng@juilliard.edu
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .nav-links { display: none !important; }
          .hamburger { display: inline-flex !important; }
        }
      `}</style>
    </nav>
  );
};

export default Nav
