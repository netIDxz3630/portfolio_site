const TRAINING = {
  institutions: [
    { period: '2024 – 2026', name: 'The Juilliard School', detail: 'Master of Music, Vocal Arts', city: 'New York, NY' },
    { period: '2020 – 2024', name: 'Curtis Institute of Music', detail: 'Bachelor of Music, Voice', city: 'Philadelphia, PA' },
    { period: 'Summer 2024', name: 'Music Academy of the West', detail: 'Lehrer Vocal Fellow', city: 'Santa Barbara, CA' },
    { period: 'Summer 2023', name: "Aspen Music Festival", detail: 'Opera Fellow', city: 'Aspen, CO' },
  ],
  teachers: [
    { name: 'Edith Bers', role: 'Principal voice teacher', place: 'Juilliard' },
    { name: 'Marlena Malas', role: 'Voice, coaching', place: 'Curtis' },
    { name: 'Ken Noda', role: 'Vocal coach & lieder', place: 'Juilliard' },
    { name: 'Diane Richardson', role: 'Diction (French & Italian)', place: 'Juilliard' },
    { name: 'Brian Zeger', role: 'Artist Diploma coaching', place: 'Juilliard' },
  ],
  awards: [
    { year: '2025', title: 'Marilyn Horne Song Competition', detail: 'First Prize' },
    { year: '2025', title: 'Gerda Lissner Foundation', detail: 'Finalist — Lieder/Song Division' },
    { year: '2024', title: 'Metropolitan Opera Laffont Competition', detail: 'Eastern Region Winner' },
    { year: '2024', title: "George London Foundation", detail: 'Encouragement Award' },
    { year: '2023', title: 'Liederkranz Foundation Competition', detail: 'Second Prize — Lieder' },
  ],
};

const Training = () => {
  return (
    <section id="training" style={{ padding: '140px 0', background: 'var(--ivory)' }}>
      <div className="container">
        <div style={{ marginBottom: 64 }}>
          <div className="eyebrow" style={{ marginBottom: 20 }}>V · The Lineage</div>
          <h2 className="display" style={{ fontSize: 'clamp(40px, 5vw, 72px)', color: 'var(--ink)', maxWidth: 900 }}>
            Training, teachers, &amp; <span style={{ color: 'var(--gold-deep)', fontStyle: 'italic' }}>recognition</span>.
          </h2>
        </div>

        <div className="training-grid" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 64 }}>
          {/* LEFT — Institutions timeline */}
          <div>
            <div className="eyebrow" style={{ marginBottom: 24, color: 'var(--ink-50)' }}>Institutions &amp; Programs</div>
            <div style={{ position: 'relative' }}>
              {/* Timeline spine */}
              <div style={{ position: 'absolute', left: 8, top: 12, bottom: 12, width: 1, background: 'var(--ink-15)' }} />
              {TRAINING.institutions.map((it, i) => (
                <div key={i} style={{ position: 'relative', paddingLeft: 40, paddingBottom: 36 }}>
                  <div style={{
                    position: 'absolute', left: 0, top: 6,
                    width: 17, height: 17, borderRadius: '50%',
                    background: 'var(--ivory)',
                    border: '1px solid var(--gold)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--gold)' }} />
                  </div>
                  <div className="eyebrow" style={{ marginBottom: 6, color: 'var(--gold-deep)' }}>{it.period}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 26, color: 'var(--ink)', marginBottom: 4, lineHeight: 1.15 }}>
                    {it.name}
                  </div>
                  <div style={{ fontSize: 14, color: 'var(--ink-70)', fontFamily: 'var(--font-serif)' }}>{it.detail} · {it.city}</div>
                </div>
              ))}
            </div>

            {/* Teachers */}
            <div style={{ marginTop: 40, paddingTop: 40, borderTop: '1px solid var(--ink-15)' }}>
              <div className="eyebrow" style={{ marginBottom: 24, color: 'var(--ink-50)' }}>Principal Teachers &amp; Coaches</div>
              <div style={{ display: 'grid', gap: 14 }}>
                {TRAINING.teachers.map((t, i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.5fr 0.8fr', gap: 16, padding: '8px 0', borderBottom: '1px dashed var(--ink-15)' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 18, color: 'var(--ink)' }}>{t.name}</div>
                    <div style={{ fontSize: 13, color: 'var(--ink-70)', fontFamily: 'var(--font-serif)' }}>{t.role}</div>
                    <div style={{ fontSize: 11, color: 'var(--ink-50)', letterSpacing: '0.15em', textTransform: 'uppercase', textAlign: 'right' }}>{t.place}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Awards */}
          <div style={{ background: 'var(--ink)', color: 'var(--ivory)', padding: 48, borderRadius: 4, position: 'relative', overflow: 'hidden' }}>
            <div aria-hidden style={{
              position: 'absolute', top: -80, right: -80, width: 300, height: 300,
              background: 'radial-gradient(circle, rgba(176,136,64,0.15), transparent 70%)',
              pointerEvents: 'none',
            }} />
            <div style={{ position: 'relative' }}>
              <div className="eyebrow" style={{ color: 'var(--gold-soft)', marginBottom: 16 }}>Selected Honours</div>
              <h3 className="display" style={{ fontSize: 44, color: 'var(--ivory)', marginBottom: 32 }}>
                Prizes<br/>&amp; <em style={{ color: 'var(--gold-soft)' }}>distinctions.</em>
              </h3>

              <div style={{ display: 'grid', gap: 24 }}>
                {TRAINING.awards.map((a, i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '56px 1fr', gap: 16, paddingBottom: 16, borderBottom: '1px solid rgba(244,237,224,0.1)' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 28, color: 'var(--gold-soft)', lineHeight: 1 }}>
                      {a.year}
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 20, color: 'var(--ivory)', marginBottom: 4 }}>{a.title}</div>
                      <div style={{ fontSize: 12, color: 'rgba(244,237,224,0.6)', letterSpacing: '0.08em' }}>{a.detail}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 32, fontSize: 13, color: 'rgba(244,237,224,0.5)', fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
                Full curriculum vitae available in the downloadable résumé.
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .training-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
};

window.Training = Training;
