import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations'

const videoTestimonials = [
  {
    vimeoId: '1176417772',
    caption: '"De 9K para 136K seguidores"',
    name: 'Negãozin',
    brand: 'Creator · TikTok',
    thumb: '/assets/img/negaozin.jpg',
  },
  {
    vimeoId: '1175273058',
    caption: '"foi GAME CHANGER total"',
    name: 'Valmor Arenhart',
    brand: 'KS Metais',
    thumb: '/assets/img/image-8-2.jpg',
  },
  {
    vimeoId: '1175273109',
    caption: '"os resultados superaram tudo"',
    name: 'Fundadora',
    brand: 'Casa Tropical',
    thumb: '/assets/img/ct/founder_white.png',
  },
]

const textTestimonials = [
  {
    quote: 'Arthur entendeu o nosso negocio, identificou onde estavamos perdendo dinheiro e entregou resultados reais em poucas semanas. O CPL caiu mais de 79%.',
    author: 'Valmor Arenhart',
    role: 'Fundador · KS Metais',
    photo: '/assets/img/image-8-2.jpg',
  },
  {
    quote: 'Time analitico, com discussoes de alto nivel e que saem do basico das agencias tradicionais. Entrega real.',
    author: 'Fundadora',
    role: 'Casa Tropical',
    photo: '/assets/img/ct/founder_white.png',
  },
  {
    quote: 'De zero a 500 assinaturas pagas. A Ruckert trouxe uma estrategia de funil que nos colocou no mapa em 3 mercados internacionais.',
    author: 'Founder',
    role: 'Pick My Brain · AI SaaS',
    photo: null,
  },
]

function Stars() {
  return (
    <div style={{ display: 'flex', gap: 3, marginBottom: 16 }}>
      {[1,2,3,4,5].map(n => (
        <svg key={n} width="16" height="16" viewBox="0 0 24 24" fill="#facc15" stroke="none">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const { lang } = useLanguage()
  const t = translations[lang].testimonials

  return (
    <section style={{
      padding: 'clamp(60px, 8vw, 100px) clamp(16px, 4vw, 32px)',
      borderTop: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <h2 style={{
          fontSize: 'clamp(28px, 4vw, 48px)',
          fontWeight: 400, letterSpacing: '-0.02em',
          textAlign: 'center', marginBottom: 56,
        }}>
          {t.label.split('parceiros')[0]}<strong style={{ fontWeight: 900, fontStyle: 'italic' }}>{lang === 'pt' ? 'parceiros' : 'partners'}</strong>{t.label.split(lang === 'pt' ? 'parceiros' : 'partners')[1]}
        </h2>

        {/* Big container card */}
        <div style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: 20,
          padding: 'clamp(24px, 3vw, 40px)',
        }}>
          {/* Grid: videos + text cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 16,
            marginBottom: 24,
          }} className="testimonial-grid">
            {/* Mobile: vídeos empilhados */}
            {/* Video cards */}
            {videoTestimonials.map((v, i) => (
              <a
                key={i}
                href={`https://vimeo.com/${v.vimeoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="video-card"
                style={{
                  borderRadius: 14, overflow: 'hidden',
                  position: 'relative', aspectRatio: '9/14',
                  background: `linear-gradient(160deg, rgba(34,197,94,0.15) 0%, #0a0f0a 100%)`,
                  border: '1px solid rgba(34,197,94,0.15)',
                  maxHeight: 380,
                  display: 'block',
                  textDecoration: 'none',
                }}
              >
                {/* Thumbnail (always visible, iframe loads on top on desktop) */}
                <img
                  src={v.thumb}
                  alt={v.name}
                  style={{
                    position: 'absolute', inset: 0,
                    width: '100%', height: '100%',
                    objectFit: 'cover',
                  }}
                />
                {/* iframe overlay — desktop only */}
                <iframe
                  className="video-iframe"
                  src={`https://player.vimeo.com/video/${v.vimeoId}?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=1&loop=1&background=1&playsinline=1`}
                  style={{
                    position: 'absolute', inset: 0,
                    width: '100%', height: '100%', border: 'none',
                    zIndex: 1,
                  }}
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                  allowFullScreen
                  title={v.name}
                />
                {/* Caption overlay */}
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.88))',
                  padding: '40px 16px 16px',
                  zIndex: 3,
                }}>
                  <p style={{ fontSize: 12, color: '#fff', fontWeight: 600, lineHeight: 1.4 }}>
                    {v.caption}
                  </p>
                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>
                    {v.name}, {v.brand}
                  </p>
                </div>
                {/* Play button */}
                <div style={{
                  position: 'absolute', top: '50%', left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: 52, height: 52, borderRadius: '50%',
                  background: 'rgba(0,0,0,0.55)',
                  border: '1.5px solid rgba(255,255,255,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  zIndex: 4,
                  backdropFilter: 'blur(4px)',
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </a>
            ))}

            {/* Text testimonial cards */}
            {textTestimonials.map((t, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--border)',
                borderRadius: 14,
                padding: '28px 24px',
                display: 'flex', flexDirection: 'column',
                justifyContent: 'space-between',
              }}>
                <div>
                  <Stars />
                  <p style={{
                    fontSize: 14, color: 'var(--text)', lineHeight: 1.6,
                    fontStyle: 'italic',
                  }}>
                    " {t.quote} "
                  </p>
                </div>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  marginTop: 20,
                }}>
                  {t.photo ? (
                    <img src={t.photo} alt={t.author} style={{
                      width: 36, height: 36, borderRadius: '50%',
                      objectFit: 'cover', flexShrink: 0,
                    }} onError={e => { e.target.style.display = 'none' }} />
                  ) : (
                    <div style={{
                      width: 36, height: 36, borderRadius: '50%',
                      background: 'rgba(34,197,94,0.15)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 14, fontWeight: 800, color: 'var(--accent)',
                      flexShrink: 0,
                    }}>
                      {t.author[0]}
                    </div>
                  )}
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>
                      {t.author}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA button */}
          <a href="#contato" style={{
            display: 'block', width: '100%',
            padding: '16px 0', borderRadius: 12,
            border: '1px solid var(--border)',
            textAlign: 'center',
            color: 'var(--text)', fontSize: 14, fontWeight: 600,
            textDecoration: 'none',
            transition: 'all 0.3s',
          }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--accent)'
              e.currentTarget.style.color = 'var(--accent)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text)'
            }}
          >
            {t.cta}
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .testimonial-grid {
            grid-template-columns: 1fr !important;
          }
        }
        /* Mobile: esconde iframe, mostra só thumbnail */
        @media (max-width: 768px) {
          .video-iframe {
            display: none !important;
          }
        }
      `}</style>
    </section>
  )
}
