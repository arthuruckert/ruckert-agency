const logos = [
  { src: '/assets/img/ks_logo.png', name: 'KS Metais' },
  { src: '/assets/img/image-10-1.png', name: 'Pick My Brain' },
  { src: '/assets/img/image-15-1.png', name: 'MOSSY' },
  { src: '/assets/img/image-19-1.png', name: 'Traffic Raptors' },
  { src: '/assets/img/image-21-1.png', name: 'Rotoplast' },
  { src: '/assets/img/image-5-1.png', name: 'Casa Tropical' },
  { src: '/assets/img/bloom_2000_image-1-1.png', name: 'Bloom → Loum' },
  { src: '/assets/img/negaozin.jpg', name: 'Negãozin', round: true },
  { src: '/assets/img/logos/minas-brasil.png', name: 'Drogaria Minas-Brasil' },
  { src: '/assets/img/logos/neon-custom.png', name: 'Neon Custom' },
  { src: '/assets/img/logos/fluvimar.png', name: 'Fluvimar' },
  { src: '/assets/img/logos/orthoderme.png', name: 'OrthoDerme' },
  { src: '/assets/img/logos/biominas.png', name: 'Laboratório Biominas' },
  { src: '/assets/img/logos/quemfornece.png', name: 'QuemFornece' },
  { src: '/assets/img/logos/satin-naturel.png', name: 'Satin Naturel' },
  { src: '/assets/img/logos/interbrax.png', name: 'Interbrax' },
  { src: '/assets/img/logos/rhla.png', name: 'RHLA Construtora' },
  { src: '/assets/img/logos/asianbrax.png', name: 'Asianbrax' },
  { src: '/assets/img/logos/impresilk.png', name: 'Impresilk' },
  { src: '/assets/img/logos/uneworld.png', name: 'Une World Viagens' },
  { src: '/assets/img/logos/souprev.png', name: 'Souprev' },
  { src: '/assets/img/logos/cris-rabaioli.png', name: 'Cris Rabaioli' },
]

function LogoMarquee({ items, direction = 'left', duration = 30 }) {
  const repeated = [...items, ...items, ...items, ...items]
  return (
    <div style={{
      overflow: 'hidden',
      maskImage: 'linear-gradient(90deg, transparent, black 5%, black 95%, transparent)',
      WebkitMaskImage: 'linear-gradient(90deg, transparent, black 5%, black 95%, transparent)',
    }}>
      <div
        className={`logo-marquee logo-marquee-${direction}`}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(40px, 5vw, 72px)',
          width: 'max-content',
          animationDuration: `${duration}s`,
        }}
      >
        {repeated.map((l, i) => (
          <img
            key={i}
            src={l.src}
            alt={l.name}
            className="logo-marquee-img"
            style={{
              height: l.round ? 48 : 'clamp(28px, 3.5vw, 44px)',
              width: l.round ? 48 : 'auto',
              maxWidth: 140,
              objectFit: l.round ? 'cover' : 'contain',
              borderRadius: l.round ? '50%' : 0,
              flexShrink: 0,
            }}
            onError={e => { e.target.style.display = 'none' }}
          />
        ))}
      </div>
    </div>
  )
}

export default function LogoBar() {
  return (
    <section style={{
      padding: '100px 0 80px',
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Aurora background */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
      }}>
        <div style={{
          position: 'absolute',
          width: '130%', height: '130%',
          top: '-15%', left: '-15%',
          background: `
            radial-gradient(ellipse 40% 50% at 30% 50%, rgba(34,197,94,0.06) 0%, transparent 70%),
            radial-gradient(ellipse 35% 45% at 70% 40%, rgba(249,115,22,0.05) 0%, transparent 70%),
            radial-gradient(ellipse 30% 40% at 50% 60%, rgba(168,85,247,0.04) 0%, transparent 70%)
          `,
          filter: 'blur(60px)',
        }} />
      </div>

      {/* Content */}
      <div style={{
        textAlign: 'center', padding: '0 32px', marginBottom: 56,
        position: 'relative', zIndex: 1,
      }}>
        <h2 style={{
          fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 900,
          letterSpacing: '-0.04em', lineHeight: 1.05,
          marginBottom: 20,
          textTransform: 'uppercase',
          fontStyle: 'italic',
        }}>
          Deixamos de lado<br />o "achismo".
        </h2>
        <p style={{
          fontSize: 'clamp(15px, 1.8vw, 19px)', color: 'var(--muted)',
          lineHeight: 1.6, maxWidth: 560, margin: '0 auto 32px',
        }}>
          Unimos <strong style={{ color: 'var(--text)' }}>engenharia de dados</strong> e{' '}
          <strong style={{ color: 'var(--text)' }}>trafego pago</strong> para
          gerar crescimento previsivel no seu negocio.
        </p>
        <a href="#contato" style={{
          display: 'inline-block',
          padding: '14px 36px',
          borderRadius: 100,
          border: '1px solid rgba(255,255,255,0.15)',
          color: 'var(--text)',
          fontSize: 14, fontWeight: 600,
          textDecoration: 'none',
          transition: 'all 0.3s',
        }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'var(--accent)'
            e.currentTarget.style.color = 'var(--accent)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
            e.currentTarget.style.color = 'var(--text)'
          }}
        >
          Entre em contato
        </a>
      </div>

      {/* Logo marquee — single row, big logos, no cards */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <LogoMarquee items={logos} direction="left" duration={35} />
      </div>

      <style>{`
        @keyframes logoMarqueeLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes logoMarqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .logo-marquee {
          will-change: transform;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        .logo-marquee-left { animation-name: logoMarqueeLeft; }
        .logo-marquee-right { animation-name: logoMarqueeRight; }
        .logo-marquee:hover { animation-play-state: paused; }
        .logo-marquee-img {
          filter: grayscale(1) brightness(1.5);
          opacity: 0.4;
          transition: all 0.3s ease;
        }
        .logo-marquee-img:hover {
          filter: grayscale(0) brightness(1);
          opacity: 1;
        }
      `}</style>
    </section>
  )
}
