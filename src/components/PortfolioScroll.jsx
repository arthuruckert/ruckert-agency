import { useState } from 'react'

const landingPages = [
  { src: '/assets/img/ct/store1.jpg', label: 'Casa Tropical — E-commerce' },
  { src: '/assets/img/bloom_2003_image-4-2.jpeg', label: 'Loum — Moda Feminina' },
  { src: '/assets/img/ct/store3.jpg', label: 'Casa Tropical — Loja' },
  { src: '/assets/img/bloom_2004_image-4-3.jpeg', label: 'Loum — Coleção' },
  { src: '/assets/img/ct/ysl_bags.jpg', label: 'Casa Tropical × YSL' },
  { src: '/assets/img/bloom_2005_image-4-4.jpeg', label: 'Loum — Lookbook' },
]

const socialMedia = [
  { src: '/assets/img/ct/store2.jpg', label: 'Casa Tropical — Feed' },
  { src: '/assets/img/cases/orthoderme-p1.png', label: 'OrthoDerme — Social' },
  { src: '/assets/img/negaozin.jpg', label: 'Negãozin — Creator' },
  { src: '/assets/img/cases/uneworld-p1.png', label: 'Une World — Social' },
  { src: '/assets/img/ct/ysl_event1.jpg', label: 'Casa Tropical × YSL Event' },
  { src: '/assets/img/cases/seriabello-p2.png', label: 'Seria Bello & Vigano — Advocacia' },
  { src: '/assets/img/bloom_2006_image-5-1.jpeg', label: 'Loum — Social' },
  { src: '/assets/img/cases/nutrifit-p2.png', label: 'Marcos Portal — Nutrição' },
  { src: '/assets/img/cases/orthoderme-p7.png', label: 'OrthoDerme — Conteúdo' },
  { src: '/assets/img/ct/ysl_event2.jpg', label: 'Casa Tropical × YSL' },
  { src: '/assets/img/cases/uneworld-p4.png', label: 'Une World — Destinos' },
  { src: '/assets/img/cases/seriabello-p5.png', label: 'Seria Bello & Vigano — Feed' },
  { src: '/assets/img/cases/nutrifit-p4.png', label: 'Marcos Portal — Conteúdo' },
  { src: '/assets/img/cases/orthoderme-p3.png', label: 'OrthoDerme — Feed' },
  { src: '/assets/img/cases/uneworld-p7.png', label: 'Une World — Viagens' },
]

function ScrollRow({ items, direction = 'left', speed = 35, onImageClick }) {
  const doubled = [...items, ...items]
  const animName = direction === 'left' ? 'scroll-left' : 'scroll-right'

  return (
    <div style={{ overflow: 'hidden', position: 'relative' }}>
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: 100,
        background: 'linear-gradient(90deg, var(--bg), transparent)',
        zIndex: 2, pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', right: 0, top: 0, bottom: 0, width: 100,
        background: 'linear-gradient(270deg, var(--bg), transparent)',
        zIndex: 2, pointerEvents: 'none',
      }} />

      <div style={{
        display: 'flex', gap: 20, width: 'max-content',
        animation: `${animName} ${speed}s linear infinite`,
      }}>
        {doubled.map((item, i) => (
          <div key={i} style={{
            width: 320, flexShrink: 0, borderRadius: 14, overflow: 'hidden',
            border: '1px solid var(--border)', background: 'var(--card)',
            transition: 'transform 0.3s, border-color 0.3s',
            cursor: 'pointer',
            position: 'relative',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.borderColor = 'rgba(34,197,94,0.25)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.borderColor = 'var(--border)' }}
            onClick={() => onImageClick(item)}
          >
            <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', position: 'relative' }}>
              <img src={item.src} alt={item.label}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s ease' }}
                onError={e => { e.target.parentElement.style.background = 'var(--card2)' }}
              />
              {/* Expand icon */}
              <div style={{
                position: 'absolute', top: 10, right: 10,
                width: 30, height: 30, borderRadius: 8,
                background: 'rgba(0,0,0,0.45)',
                backdropFilter: 'blur(8px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid rgba(255,255,255,0.1)',
                opacity: 0.7,
                transition: 'opacity 0.2s',
              }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 3h6v6" />
                  <path d="M9 21H3v-6" />
                  <path d="M21 3l-7 7" />
                  <path d="M3 21l7-7" />
                </svg>
              </div>
            </div>
            <div style={{ padding: '12px 16px', fontSize: 12, fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.02em' }}>
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function PortfolioScroll() {
  const [expanded, setExpanded] = useState(null) // { src, label }

  return (
    <section style={{ padding: '100px 0', borderTop: '1px solid var(--border)', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 16 }}>
            Portfólio
          </p>
          <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.03em' }}>
            Projetos que{' '}
            <span style={{ color: 'var(--accent)' }}>entregamos.</span>
          </h2>
        </div>
      </div>

      {/* Landing Pages */}
      <div style={{ marginBottom: 48 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', marginBottom: 20 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
            borderRadius: 100, padding: '6px 16px',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" />
            </svg>
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)', letterSpacing: '0.04em' }}>
              E-commerce & Landing Pages
            </span>
          </div>
        </div>
        <ScrollRow items={landingPages} direction="left" speed={40} onImageClick={setExpanded} />
      </div>

      {/* Social Media */}
      <div>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', marginBottom: 20 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
            borderRadius: 100, padding: '6px 16px',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1.5" fill="var(--accent)" stroke="none" />
            </svg>
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)', letterSpacing: '0.04em' }}>
              Social Media & Conteúdo
            </span>
          </div>
        </div>
        <ScrollRow items={socialMedia} direction="right" speed={45} onImageClick={setExpanded} />
      </div>

      {/* Lightbox */}
      {expanded && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            background: 'rgba(5,5,8,0.92)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            cursor: 'pointer',
            animation: 'portfolioLightboxIn 0.3s ease',
          }}
          onClick={() => setExpanded(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setExpanded(null)}
            style={{
              position: 'absolute', top: 24, right: 24,
              width: 44, height: 44, borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#fff', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'background 0.2s',
              zIndex: 10001,
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </button>

          {/* Expanded image */}
          <img
            src={expanded.src}
            alt={expanded.label}
            style={{
              maxHeight: '80vh',
              maxWidth: '90vw',
              objectFit: 'contain',
              borderRadius: 16,
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 20px 80px rgba(0,0,0,0.6)',
            }}
            onClick={e => e.stopPropagation()}
          />

          {/* Label */}
          <p style={{
            marginTop: 20,
            fontSize: 15, fontWeight: 600, color: 'var(--text)', textAlign: 'center',
            fontFamily: "'Syne', sans-serif",
            letterSpacing: '-0.01em',
          }}>
            {expanded.label}
          </p>
        </div>
      )}

      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        @keyframes portfolioLightboxIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  )
}
