// Accepts an array of videos: { title, subtitle, youtubeUrl, thumbnailUrl }
// Auto-scrolls horizontally, pauses on hover, mobile-friendly touch scroll.

const DEFAULT_VIDEOS = [
  { title: 'Una furtiva lagrima',             subtitle: "L'Elisir d'Amore — G. Donizetti",      youtubeUrl: 'https://www.youtube.com/watch?v=cWc7vYjgnTs' },
  { title: 'Dies Bildnis ist bezaubernd schön', subtitle: 'Die Zauberflöte — W. A. Mozart',      youtubeUrl: 'https://www.youtube.com/watch?v=fXr4KP7kbLA' },
  { title: "Un'aura amorosa",                  subtitle: 'Così fan tutte — W. A. Mozart',        youtubeUrl: 'https://www.youtube.com/watch?v=jZmi0-tvuUE' },
  { title: 'Pourquoi me réveiller',            subtitle: 'Werther — J. Massenet',                youtubeUrl: 'https://www.youtube.com/watch?v=Hn8OFn00VwU' },
  { title: 'Ich grolle nicht',                 subtitle: 'Dichterliebe — R. Schumann',           youtubeUrl: 'https://www.youtube.com/watch?v=qxgCTejaOsU' },
  { title: 'Il mio tesoro',                    subtitle: 'Don Giovanni — W. A. Mozart',          youtubeUrl: 'https://www.youtube.com/watch?v=lqG9HixZ0qs' },
];

function getYouTubeId(url) {
  if (!url) return '';
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? m[1] : url;
}

const Performances = ({ videos }) => {
  const data = (videos && videos.length ? videos : DEFAULT_VIDEOS).map(v => ({
    ...v,
    _id: getYouTubeId(v.youtubeUrl),
    _thumb: v.thumbnailUrl || `https://img.youtube.com/vi/${getYouTubeId(v.youtubeUrl)}/hqdefault.jpg`,
  }));

  const [playingId, setPlayingId] = React.useState(null);
  const trackRef = React.useRef(null);
  const paused = React.useRef(false);
  const rafRef = React.useRef(null);

  // Duplicate list once for seamless looping
  const loop = [...data, ...data];

  // Auto-scroll loop (rAF)
  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const speed = 0.5; // px per frame (~30px/sec at 60fps)
    let last = performance.now();

    const step = (now) => {
      const dt = Math.min(48, now - last);
      last = now;
      if (!paused.current && !playingId) {
        track.scrollLeft += (speed * dt) / 16;
        // When we've scrolled past the first copy, reset to start of second loop
        const half = track.scrollWidth / 2;
        if (track.scrollLeft >= half) track.scrollLeft -= half;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [playingId]);

  // Pause on hover / focus / touch / any user scroll
  const pauseFor = (ms = 0) => {
    paused.current = true;
    if (ms) setTimeout(() => { paused.current = false; }, ms);
  };
  const resume = () => { if (!playingId) paused.current = false; };

  return (
    <section id="performances" style={{
      padding: '140px 0',
      background: 'var(--dark-ivory, #2a2620)',
      color: 'var(--ivory)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div className="container">
        <div className="perf-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 24 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 20, color: 'var(--gold-soft)' }}>III · The Performances</div>
            <h2 className="display" style={{ fontSize: 'clamp(40px, 5vw, 72px)', color: 'var(--ivory)' }}>
              In the hall<span style={{ color: 'var(--gold-soft)' }}>.</span>
            </h2>
          </div>
          <div style={{ maxWidth: 380, fontSize: 15, color: 'rgba(244,237,224,0.7)', lineHeight: 1.65, fontFamily: 'var(--font-serif)' }}>
            Selected recordings from concert stage and conservatory performance. Hover to pause the reel · click any card to play.
          </div>
        </div>
      </div>

      {/* Full-bleed marquee */}
      <div
        ref={trackRef}
        onMouseEnter={() => pauseFor()}
        onMouseLeave={() => resume()}
        onFocusCapture={() => pauseFor()}
        onBlurCapture={() => resume()}
        onTouchStart={() => pauseFor()}
        onTouchEnd={() => pauseFor(2500)}
        className="perf-track"
        style={{
          display: 'flex',
          gap: 24,
          overflowX: 'auto',
          scrollbarWidth: 'none',
          WebkitOverflowScrolling: 'touch',
          padding: '20px 48px 32px',
          scrollBehavior: 'auto',
        }}
      >
        {loop.map((v, i) => (
          <VideoCard
            key={`${v._id}-${i}`}
            v={v}
            isPlaying={playingId === `${v._id}-${i}`}
            onPlay={() => { setPlayingId(`${v._id}-${i}`); pauseFor(); }}
            onClose={() => { setPlayingId(null); }}
          />
        ))}
      </div>

      {/* Edge fades */}
      <div aria-hidden className="perf-fade-l" />
      <div aria-hidden className="perf-fade-r" />

      <style>{`
        .perf-track::-webkit-scrollbar { display: none; }
        .perf-card {
          flex: 0 0 auto;
          width: 420px;
          aspect-ratio: 16/10;
          position: relative;
          border-radius: 4px;
          overflow: hidden;
          cursor: pointer;
          background: #000;
          box-shadow: 0 20px 40px rgba(0,0,0,0.28);
          transition: transform 500ms var(--ease), box-shadow 500ms var(--ease);
        }
        .perf-card:hover { transform: translateY(-4px); box-shadow: 0 30px 60px rgba(0,0,0,0.38); }
        .perf-card.playing { width: 640px; }
        .perf-play-btn {
          position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%);
          width: 72px; height: 72px; border-radius: 50%;
          border: 1px solid var(--gold);
          background: rgba(14,13,11,0.45);
          backdrop-filter: blur(4px);
          display: flex; align-items: center; justify-content: center;
          transition: all 400ms var(--ease);
        }
        .perf-card:hover .perf-play-btn { background: rgba(176,136,64,0.35); transform: translate(-50%,-50%) scale(1.08); }
        .perf-fade-l, .perf-fade-r {
          position: absolute; top: 0; bottom: 0; width: 80px; pointer-events: none; z-index: 2;
        }
        .perf-fade-l { left: 0; background: linear-gradient(to right, var(--dark-ivory, #2a2620), transparent); }
        .perf-fade-r { right: 0; background: linear-gradient(to left, var(--dark-ivory, #2a2620), transparent); }
        @media (max-width: 768px) {
          .perf-card { width: 320px; }
          .perf-card.playing { width: 320px; aspect-ratio: 16/11; }
          .perf-track { padding-left: 24px !important; padding-right: 24px !important; }
          .perf-fade-l, .perf-fade-r { width: 40px; }
        }
      `}</style>
    </section>
  );
};

const VideoCard = ({ v, isPlaying, onPlay, onClose }) => {
  if (isPlaying) {
    return (
      <div className="perf-card playing" onClick={e => e.stopPropagation()}>
        <iframe
          src={`https://www.youtube.com/embed/${v._id}?autoplay=1&rel=0`}
          title={v.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
        />
        <button
          onClick={onClose}
          aria-label="Close video"
          style={{
            position: 'absolute', top: 10, right: 10, zIndex: 3,
            width: 32, height: 32, borderRadius: '50%',
            background: 'rgba(14,13,11,0.75)', color: 'var(--ivory)',
            border: '1px solid rgba(244,237,224,0.2)',
            fontSize: 16, lineHeight: 1,
          }}
        >×</button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onPlay}
      className="perf-card"
      style={{
        border: '1px solid rgba(244,237,224,0.08)',
        backgroundImage: `url(${v._thumb})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        textAlign: 'left',
        padding: 0,
      }}
      aria-label={`Play ${v.title}`}
    >
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(14,13,11,0.85) 0%, rgba(14,13,11,0.15) 50%, rgba(14,13,11,0.35) 100%)',
      }} />

      <div className="perf-play-btn">
        <svg width="22" height="22" viewBox="0 0 28 28" fill="var(--gold)">
          <path d="M6 3 L24 14 L6 25 Z" />
        </svg>
      </div>

      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        padding: '20px 24px',
        color: 'var(--ivory)',
      }}>
        <div style={{
          fontFamily: 'var(--font-display)', fontStyle: 'italic',
          fontSize: 26, lineHeight: 1.1, marginBottom: 6,
        }}>{v.title}</div>
        <div style={{ fontSize: 12, color: 'rgba(244,237,224,0.65)', fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>
          {v.subtitle}
        </div>
      </div>
    </button>
  );
};

window.Performances = Performances;
