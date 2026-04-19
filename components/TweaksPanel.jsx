// In-page tweaks panel.
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "ink-ivory-gold",
  "density": "editorial",
  "displayFont": "cormorant",
  "heroHeadline": "Haoran Deng",
  "heroTagline": "A voice shaped by conservatory rigor — an instrument prepared for the stage.",
  "imageTreatment": "warm-sepia"
}/*EDITMODE-END*/;

const PALETTES = {
  'ink-ivory-gold': { ink: '#0e0d0b', ivory: '#f4ede0', paper: '#fbf6ec', darkIvory: '#2a2620', gold: '#b08840', goldSoft: '#c9a768', goldDeep: '#8a6a30' },
  'midnight-navy':  { ink: '#0a1220', ivory: '#f1ece2', paper: '#f8f3e7', darkIvory: '#1c2435', gold: '#a88648', goldSoft: '#c4a066', goldDeep: '#856830' },
  'burgundy-hall':  { ink: '#1a0e10', ivory: '#f4ece0', paper: '#faf2e6', darkIvory: '#2e1a1d', gold: '#a0743d', goldSoft: '#c19566', goldDeep: '#7d5828' },
  'pure-mono':      { ink: '#0f0f0f', ivory: '#f5f5f0', paper: '#fafaf5', darkIvory: '#26251f', gold: '#6b6b66', goldSoft: '#8a8a85', goldDeep: '#4a4a48' },
};

const DENSITIES = {
  'editorial': { sectionY: 140, container: 1440 },
  'airy': { sectionY: 200, container: 1400 },
  'compact': { sectionY: 96, container: 1280 },
};

const FONTS = {
  'cormorant': '"Cormorant Garamond", "EB Garamond", Georgia, serif',
  'playfair': '"Playfair Display", Georgia, serif',
  'libre-caslon': '"Libre Caslon Text", Georgia, serif',
  'eb-garamond': '"EB Garamond", Georgia, serif',
};

const IMAGE_TREATMENTS = {
  'warm-sepia': 'grayscale(0.15) contrast(1.05) brightness(0.98) sepia(0.08)',
  'high-contrast': 'grayscale(0.3) contrast(1.15) brightness(0.96)',
  'natural': 'contrast(1.02)',
  'black-white': 'grayscale(1) contrast(1.1)',
};

const TweaksPanel = () => {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(false);
  const [state, setState] = React.useState(TWEAK_DEFAULTS);

  // listen for host
  React.useEffect(() => {
    const handler = (e) => {
      const d = e.data;
      if (!d || typeof d !== 'object') return;
      if (d.type === '__activate_edit_mode') { setActive(true); setOpen(true); }
      if (d.type === '__deactivate_edit_mode') { setActive(false); setOpen(false); }
    };
    window.addEventListener('message', handler);
    // announce AFTER listener attached
    try { window.parent.postMessage({ type: '__edit_mode_available' }, '*'); } catch {}
    return () => window.removeEventListener('message', handler);
  }, []);

  // Apply changes
  React.useEffect(() => {
    const root = document.documentElement;
    const p = PALETTES[state.palette] || PALETTES['ink-ivory-gold'];
    root.style.setProperty('--ink', p.ink);
    root.style.setProperty('--ink-soft', adjustLight(p.ink, 6));
    root.style.setProperty('--ink-70', hexAlpha(p.ink, 0.7));
    root.style.setProperty('--ink-50', hexAlpha(p.ink, 0.5));
    root.style.setProperty('--ink-30', hexAlpha(p.ink, 0.3));
    root.style.setProperty('--ink-15', hexAlpha(p.ink, 0.15));
    root.style.setProperty('--ink-08', hexAlpha(p.ink, 0.08));
    root.style.setProperty('--ivory', p.ivory);
    root.style.setProperty('--ivory-soft', adjustLight(p.ivory, -4));
    root.style.setProperty('--ivory-deep', adjustLight(p.ivory, -8));
    root.style.setProperty('--paper', p.paper);
    root.style.setProperty('--dark-ivory', p.darkIvory);
    root.style.setProperty('--gold', p.gold);
    root.style.setProperty('--gold-soft', p.goldSoft);
    root.style.setProperty('--gold-deep', p.goldDeep);
    root.style.setProperty('--gold-glow', hexAlpha(p.gold, 0.12));

    root.style.setProperty('--font-display', FONTS[state.displayFont] || FONTS.cormorant);

    // update sections
    document.documentElement.dataset.density = state.density;

    // image treatment
    document.querySelectorAll('[data-headshot-img], section#gallery img').forEach(img => {
      img.style.filter = IMAGE_TREATMENTS[state.imageTreatment] || IMAGE_TREATMENTS['warm-sepia'];
    });
  }, [state]);

  const update = (k, v) => {
    const next = { ...state, [k]: v };
    setState(next);
    try { window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [k]: v } }, '*'); } catch {}
  };

  if (!active) return null;

  return (
    <div style={{
      position: 'fixed', right: 24, bottom: 24, zIndex: 1000,
      fontFamily: 'var(--font-sans)',
    }}>
      {!open ? (
        <button onClick={() => setOpen(true)} style={{
          padding: '12px 20px', borderRadius: 999, background: 'var(--ink)', color: 'var(--ivory)',
          fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase',
          border: '1px solid var(--gold)', boxShadow: '0 10px 30px rgba(14,13,11,0.25)',
        }}>Tweaks</button>
      ) : (
        <div style={{
          width: 320, maxHeight: '80vh', overflowY: 'auto',
          background: 'var(--ivory)', color: 'var(--ink)',
          border: '1px solid var(--ink-15)',
          borderRadius: 6, boxShadow: '0 30px 60px rgba(14,13,11,0.25)',
          padding: 20,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, paddingBottom: 12, borderBottom: '1px solid var(--ink-15)' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 20 }}>Tweaks</div>
            <button onClick={() => setOpen(false)} style={{ fontSize: 18, color: 'var(--ink-50)' }}>×</button>
          </div>

          <TweakField label="Palette">
            <Select value={state.palette} onChange={v => update('palette', v)} opts={[
              ['ink-ivory-gold', 'Ink · Ivory · Gold'],
              ['midnight-navy', 'Midnight Navy'],
              ['burgundy-hall', 'Burgundy Hall'],
              ['pure-mono', 'Pure Mono'],
            ]} />
          </TweakField>

          <TweakField label="Display font">
            <Select value={state.displayFont} onChange={v => update('displayFont', v)} opts={[
              ['cormorant', 'Cormorant Garamond'],
              ['playfair', 'Playfair Display'],
              ['libre-caslon', 'Libre Caslon'],
              ['eb-garamond', 'EB Garamond'],
            ]} />
          </TweakField>

          <TweakField label="Density">
            <Select value={state.density} onChange={v => update('density', v)} opts={[
              ['editorial', 'Editorial'],
              ['airy', 'Airy'],
              ['compact', 'Compact'],
            ]} />
          </TweakField>

          <TweakField label="Photo treatment">
            <Select value={state.imageTreatment} onChange={v => update('imageTreatment', v)} opts={[
              ['warm-sepia', 'Warm sepia'],
              ['high-contrast', 'High contrast'],
              ['natural', 'Natural'],
              ['black-white', 'Black & white'],
            ]} />
          </TweakField>

          <TweakField label="Hero headline">
            <input value={state.heroHeadline} onChange={e => update('heroHeadline', e.target.value)} style={inputStyle} />
          </TweakField>

          <TweakField label="Hero tagline">
            <textarea value={state.heroTagline} onChange={e => update('heroTagline', e.target.value)} rows={3} style={{...inputStyle, resize:'vertical'}} />
          </TweakField>
        </div>
      )}
    </div>
  );
};

const inputStyle = {
  width: '100%', padding: '10px 12px', border: '1px solid var(--ink-15)', borderRadius: 3,
  background: 'var(--paper)', fontSize: 13, fontFamily: 'var(--font-sans)', color: 'var(--ink)',
};

const TweakField = ({ label, children }) => (
  <div style={{ marginBottom: 16 }}>
    <div style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-50)', marginBottom: 8 }}>{label}</div>
    {children}
  </div>
);

const Select = ({ value, onChange, opts }) => (
  <select value={value} onChange={e => onChange(e.target.value)} style={inputStyle}>
    {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
  </select>
);

function hexAlpha(hex, a) {
  const h = hex.replace('#','');
  const r = parseInt(h.substring(0,2),16), g = parseInt(h.substring(2,4),16), b = parseInt(h.substring(4,6),16);
  return `rgba(${r},${g},${b},${a})`;
}
function adjustLight(hex, pct) {
  const h = hex.replace('#','');
  let r = parseInt(h.substring(0,2),16), g = parseInt(h.substring(2,4),16), b = parseInt(h.substring(4,6),16);
  r = Math.max(0, Math.min(255, r + pct));
  g = Math.max(0, Math.min(255, g + pct));
  b = Math.max(0, Math.min(255, b + pct));
  return `rgb(${r},${g},${b})`;
}

// Apply density side effect
(function setupDensityCSS() {
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    [data-density="airy"] section { padding-top: 200px !important; padding-bottom: 200px !important; }
    [data-density="compact"] section { padding-top: 96px !important; padding-bottom: 96px !important; }
  `;
  document.head.appendChild(styleEl);
})();

window.TweaksPanel = TweaksPanel;
