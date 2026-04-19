const Contact = () => {
  return (
    <section id="contact" style={{
      position: 'relative',
      padding: '160px 0 140px',
      background: 'var(--dark-ivory, #2a2620)',
      color: 'var(--ivory)',
      overflow: 'hidden',
    }}>
      {/* Ambient gold glow */}
      <div aria-hidden style={{
        position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
        width: 900, height: 600,
        background: 'radial-gradient(ellipse, rgba(176,136,64,0.16) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <div className="eyebrow" style={{ marginBottom: 24, color: 'var(--gold-soft)' }}>VII · Correspondence</div>
          <h2 className="display" style={{ fontSize: 'clamp(48px, 7vw, 112px)', color: 'var(--ivory)', marginBottom: 40, lineHeight: 0.95 }}>
            Let us<br/>
            <em style={{ color: 'var(--gold-soft)' }}>speak</em>.
          </h2>
          <p style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic',
            fontSize: 'clamp(18px, 2vw, 22px)', lineHeight: 1.55,
            color: 'rgba(244,237,224,0.75)', maxWidth: 620, margin: '0 auto 56px',
          }}>
            For performance inquiries, presenting opportunities, press, and graduate-program correspondence &mdash; please reach out directly.
          </p>

          {/* CTAs */}
          <div className="contact-ctas" style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 80 }}>
            <a href="mailto:haoran.deng@juilliard.edu" className="btn btn-gold">
              Email directly <span className="arrow">→</span>
            </a>
            <a href="mailto:haoran.deng@juilliard.edu?subject=R%C3%A9sum%C3%A9%20request" className="btn btn-outline-ivory">
              Download Résumé
            </a>
            <a href="#performances" className="btn btn-outline-ivory">
              Watch Performance
            </a>
          </div>

          {/* Contact cards */}
          <div className="contact-grid" style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1,
            background: 'rgba(244,237,224,0.08)',
            textAlign: 'left',
            borderRadius: 2, overflow: 'hidden',
          }}>
            <ContactCard label="Direct" value="haoran.deng@juilliard.edu" href="mailto:haoran.deng@juilliard.edu" kind="email" />
            <ContactCard label="Management" value="representation@avantartists.com" href="mailto:representation@avantartists.com" sub="Avant Artists · New York" kind="email" />
            <ContactCard label="Social" value="@haorandeng.tenor" href="https://instagram.com" sub="Instagram · YouTube" kind="social" />
          </div>

          {/* Signature footer */}
          <div style={{
            marginTop: 80,
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            paddingTop: 32, borderTop: '1px solid rgba(244,237,224,0.1)',
            fontSize: 12, color: 'rgba(244,237,224,0.5)', letterSpacing: '0.1em',
            flexWrap: 'wrap', gap: 16,
          }}>
            <div>© MMXXVI HAORAN DENG</div>
            <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', textTransform: 'none', letterSpacing: 0, fontSize: 14, color: 'var(--gold-soft)' }}>
              "The voice is the flower of the body." &mdash; Pound
            </div>
            <div>NEW YORK · MMXXVI</div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .contact-ctas .btn { flex: 1; min-width: 180px; }
        }
      `}</style>
    </section>
  );
};

const ContactCard = ({ label, value, sub, href, kind }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <a href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'block',
        padding: '36px 28px',
        background: hover ? 'rgba(176,136,64,0.10)' : 'rgba(14,13,11,0.22)',
        transition: 'background 300ms var(--ease)',
      }}>
      <div className="eyebrow" style={{ color: 'var(--gold-soft)', marginBottom: 14 }}>{label}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 22, color: 'var(--ivory)', wordBreak: 'break-word', marginBottom: sub ? 6 : 0 }}>
        {value}
      </div>
      {sub && <div style={{ fontSize: 12, color: 'rgba(244,237,224,0.5)', letterSpacing: '0.08em' }}>{sub}</div>}
    </a>
  );
};

window.Contact = Contact;
