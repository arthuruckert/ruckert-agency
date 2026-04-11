import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations'

const MAILTO = 'mailto:pe.ruckert@gmail.com?subject=Proposta%20%C2%B7%20Meta%20Ads&body=Olá%20equipe%20Rückert%2C%0A%0AGostaria%20de%20conversar%20sobre%20um%20projeto.%0A%0AMeu%20nome%3A%0AMinha%20empresa%3A%0ADescrição%3A%0A%0AAguardo%20retorno!'

const heroLogos = [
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

export default function Hero() {
  const { lang } = useLanguage()
  const t = translations[lang].hero

  return (
    <section className="scanlines" style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '120px 32px 60px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Aurora background */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        pointerEvents: 'none',
      }}>
        {/* Aurora mesh gradient */}
        <div className="hero-aurora" style={{
          position: 'absolute',
          width: '150%', height: '150%',
          top: '-25%', left: '-25%',
          background: `
            radial-gradient(ellipse 40% 50% at 20% 30%, rgba(34,197,94,0.08) 0%, transparent 70%),
            radial-gradient(ellipse 35% 40% at 70% 60%, rgba(34,197,94,0.05) 0%, transparent 70%),
            radial-gradient(ellipse 50% 30% at 50% 20%, rgba(59,130,246,0.04) 0%, transparent 70%)
          `,
          filter: 'blur(40px)',
          animation: 'aurora 20s ease-in-out infinite',
          backgroundSize: '200% 200%',
        }} />

        {/* Floating orbs with green tint */}
        <div className="hero-orb hero-orb-1" style={{
          position: 'absolute',
          width: 500, height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)',
          top: '-10%', right: '-5%',
          filter: 'blur(80px)',
        }} />
        <div className="hero-orb hero-orb-2" style={{
          position: 'absolute',
          width: 400, height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59,130,246,0.04) 0%, transparent 70%)',
          bottom: '10%', left: '-5%',
          filter: 'blur(80px)',
        }} />

        {/* Grid pattern - more visible */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 20%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 20%, transparent 100%)',
        }} />

        {/* Horizontal scan accent line */}
        <div className="hero-scanline" style={{
          position: 'absolute',
          width: '100%', height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(34,197,94,0.15), transparent)',
          top: '30%',
        }} />
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: 940 }}>

          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            border: '1px solid rgba(34,197,94,0.15)', borderRadius: 100,
            padding: '6px 14px', marginBottom: 40,
            background: 'rgba(34,197,94,0.04)',
            backdropFilter: 'blur(12px)',
          }}>
            <span className="pulse-green" style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
            <span style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(34,197,94,0.8)', fontWeight: 500 }}>
              {t.badge}
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(48px, 7vw, 88px)', fontWeight: 800,
            lineHeight: 1.0, letterSpacing: '-0.04em', color: 'var(--text)',
            marginBottom: 28,
          }}>
            {t.headline1} <span className="glow-text" style={{ color: 'var(--accent)', fontStyle: 'italic' }}>{t.headlineAccent1}</span> {t.headline2}{' '}
            <span className="glow-text" style={{ color: 'var(--accent)', fontStyle: 'italic' }}>{t.headlineAccent2}</span> {t.headline3}
          </h1>

          <p style={{
            fontSize: 'clamp(16px, 2vw, 19px)', color: 'var(--muted)',
            lineHeight: 1.7, maxWidth: 600, marginBottom: 48,
            fontWeight: 300,
          }}>
            <strong style={{ color: 'var(--text)', fontWeight: 600 }}>{t.sub1}</strong>{' '}
            {t.sub2}
          </p>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <a href="#cases" style={{
              background: 'var(--accent)', color: '#000', padding: '14px 28px',
              borderRadius: 8, fontSize: 14, fontWeight: 700,
              textDecoration: 'none', letterSpacing: '0.02em',
              transition: 'all 0.3s', display: 'inline-block',
              boxShadow: '0 0 20px rgba(34,197,94,0.2)',
            }}
              onMouseEnter={e => { e.target.style.boxShadow = '0 0 30px rgba(34,197,94,0.35)'; e.target.style.transform = 'translateY(-1px)' }}
              onMouseLeave={e => { e.target.style.boxShadow = '0 0 20px rgba(34,197,94,0.2)'; e.target.style.transform = 'translateY(0)' }}
            >
              {t.ctaPrimary}
            </a>
            <a href={MAILTO} style={{
              border: '1px solid var(--border)', color: 'var(--muted)',
              padding: '14px 28px', borderRadius: 8, fontSize: 14, fontWeight: 500,
              textDecoration: 'none', transition: 'all 0.3s',
              display: 'inline-block',
            }}
              onMouseEnter={e => { e.target.style.color = 'var(--text)'; e.target.style.borderColor = 'rgba(255,255,255,0.2)'; }}
              onMouseLeave={e => { e.target.style.color = 'var(--muted)'; e.target.style.borderColor = 'var(--border)'; }}
            >
              {t.ctaSecondary}
            </a>
          </div>

          {/* Trust badge */}
          <div style={{
            marginTop: 40,
            display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap',
          }}>
            <div style={{ display: 'flex', marginRight: 2 }}>
              {[
                { src: '/assets/img/ks_logo.png', name: 'KS' },
                { src: '/assets/img/bloom_2000_image-1-1.png', name: 'Bloom' },
                { src: '/assets/img/image-5-1.png', name: 'CT' },
                { src: '/assets/img/image-15-1.png', name: 'MOSSY' },
              ].map((brand, i) => (
                <div key={i} style={{
                  width: 42, height: 42, borderRadius: '50%',
                  background: '#0f0f16',
                  border: '1.5px solid rgba(255,255,255,0.08)',
                  marginLeft: i === 0 ? 0 : -12,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  overflow: 'hidden',
                  position: 'relative', zIndex: 4 - i,
                }}>
                  <img src={brand.src} alt={brand.name} style={{
                    width: '68%', height: '68%', objectFit: 'contain',
                    filter: 'grayscale(100%) brightness(1.8)',
                    opacity: 0.8,
                  }} />
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>Excellent</span>
                <div style={{ display: 'flex', gap: 2 }}>
                  {[1, 2, 3, 4, 5].map(n => (
                    <div key={n} style={{
                      width: 18, height: 18, background: '#00b67a',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff" stroke="none">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--muted)' }}>
                <span>{t.trust} <span style={{ color: 'var(--text)', fontWeight: 700 }}>{t.trustBrands}</span></span>
                <span style={{ color: 'var(--border)' }}>|</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#00b67a" />
                  </svg>
                  <span style={{ fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.01em' }}>Trustpilot</span>
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Logo marquee — full-width below hero content */}
      <div style={{
        width: '100%', position: 'relative', zIndex: 2,
        marginTop: 60,
        overflow: 'hidden',
        maskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
      }}>
        <div className="hero-logo-marquee" style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(40px, 5vw, 72px)',
          width: 'max-content',
        }}>
          {[...heroLogos, ...heroLogos, ...heroLogos, ...heroLogos].map((l, i) => (
            <img
              key={i}
              src={l.src}
              alt={l.name}
              style={{
                height: l.round ? 44 : 'clamp(24px, 3vw, 40px)',
                width: l.round ? 44 : 'auto',
                maxWidth: 130,
                objectFit: l.round ? 'cover' : 'contain',
                borderRadius: l.round ? '50%' : 0,
                flexShrink: 0,
                filter: 'grayscale(1) brightness(2)',
                opacity: 0.6,
                transition: 'all 0.3s ease',
              }}
              onError={e => { e.target.style.display = 'none' }}
              onMouseEnter={e => { e.currentTarget.style.filter = 'grayscale(0) brightness(1)'; e.currentTarget.style.opacity = '1' }}
              onMouseLeave={e => { e.currentTarget.style.filter = 'grayscale(1) brightness(2)'; e.currentTarget.style.opacity = '0.6' }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes heroLogoScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .hero-logo-marquee {
          animation: heroLogoScroll 35s linear infinite;
        }
        .hero-logo-marquee:hover {
          animation-play-state: paused;
        }
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -40px) scale(1.05); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-40px, 30px) scale(1.08); }
          66% { transform: translate(20px, -20px) scale(0.92); }
        }
        .hero-orb-1 { animation: float1 15s ease-in-out infinite; }
        .hero-orb-2 { animation: float2 18s ease-in-out infinite; }
        @keyframes scanmove {
          0% { top: 20%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 80%; opacity: 0; }
        }
        .hero-scanline { animation: scanmove 8s ease-in-out infinite; }
      `}</style>
    </section>
  )
}
