import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { lang, setLang } = useLanguage()
  const t = translations[lang].navbar

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(10,10,10,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px) saturate(1.5)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'background 0.4s, border-color 0.4s, backdrop-filter 0.4s',
      }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto', padding: '0 32px',
          height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontWeight: 800, fontSize: 15, letterSpacing: '0.02em', color: 'var(--text)', fontFamily: "'Syne', sans-serif" }}>
              RÜCKERT
            </span>
            <span style={{ fontWeight: 400, fontSize: 11, letterSpacing: '0.18em', color: 'var(--muted)', textTransform: 'uppercase' }}>
              D2C Performance
            </span>
          </a>

          {/* Desktop nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="desktop-nav">
            {t.links.map(([href, label]) => (
              href.startsWith('/') ? (
                <Link key={href} to={href} style={{
                  color: 'var(--muted)', fontSize: 13, fontWeight: 500,
                  textDecoration: 'none', letterSpacing: '0.05em', transition: 'color 0.2s',
                }}
                  onMouseEnter={e => e.target.style.color = 'var(--text)'}
                  onMouseLeave={e => e.target.style.color = 'var(--muted)'}
                >{label}</Link>
              ) : (
                <a key={href} href={href} style={{
                  color: 'var(--muted)', fontSize: 13, fontWeight: 500,
                  textDecoration: 'none', letterSpacing: '0.05em', transition: 'color 0.2s',
                }}
                  onMouseEnter={e => e.target.style.color = 'var(--text)'}
                  onMouseLeave={e => e.target.style.color = 'var(--muted)'}
                >{label}</a>
              )
            ))}

            {/* Language toggle */}
            <button
              onClick={() => setLang(l => l === 'pt' ? 'en' : 'pt')}
              style={{
                display: 'flex', alignItems: 'center', gap: 0,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--border)',
                borderRadius: 6, overflow: 'hidden',
                cursor: 'pointer', padding: 0,
              }}
            >
              {['PT', 'EN'].map(l => (
                <span key={l} style={{
                  padding: '5px 10px',
                  fontSize: 11, fontWeight: 700, letterSpacing: '0.08em',
                  color: lang === l.toLowerCase() ? '#000' : 'var(--muted)',
                  background: lang === l.toLowerCase() ? 'var(--accent)' : 'transparent',
                  transition: 'all 0.2s',
                }}>{l}</span>
              ))}
            </button>

            <a href="#contato" style={{
              background: '#fff', color: '#000', padding: '9px 20px',
              borderRadius: 6, fontSize: 13, fontWeight: 700,
              textDecoration: 'none', letterSpacing: '0.02em',
              transition: 'opacity 0.2s',
            }}
              onMouseEnter={e => e.target.style.opacity = '0.85'}
              onMouseLeave={e => e.target.style.opacity = '1'}
            >{t.cta}</a>
          </nav>

          {/* Mobile right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }} className="mobile-right">
            <button
              onClick={() => setLang(l => l === 'pt' ? 'en' : 'pt')}
              className="lang-toggle-mobile"
              style={{
                display: 'none', alignItems: 'center',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--border)',
                borderRadius: 6, overflow: 'hidden',
                cursor: 'pointer', padding: 0,
              }}
            >
              {['PT', 'EN'].map(l => (
                <span key={l} style={{
                  padding: '4px 8px',
                  fontSize: 10, fontWeight: 700, letterSpacing: '0.08em',
                  color: lang === l.toLowerCase() ? '#000' : 'var(--muted)',
                  background: lang === l.toLowerCase() ? 'var(--accent)' : 'transparent',
                  transition: 'all 0.2s',
                }}>{l}</span>
              ))}
            </button>

            <button onClick={() => setOpen(o => !o)} style={{
              display: 'none', flexDirection: 'column', gap: 5,
              background: 'none', border: 'none', cursor: 'pointer', padding: 8,
              zIndex: 110, position: 'relative',
            }} className="burger-btn" aria-label="Menu">
              <span style={{
                display: 'block', width: 22, height: 2, borderRadius: 2,
                background: open ? 'var(--accent)' : 'var(--text)',
                transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
                transform: open ? 'translateY(7px) rotate(45deg)' : 'none',
              }} />
              <span style={{
                display: 'block', width: open ? 0 : 22, height: 2, borderRadius: 2,
                background: 'var(--text)', transition: 'all 0.25s', opacity: open ? 0 : 1,
              }} />
              <span style={{
                display: 'block', width: 22, height: 2, borderRadius: 2,
                background: open ? 'var(--accent)' : 'var(--text)',
                transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
                transform: open ? 'translateY(-7px) rotate(-45deg)' : 'none',
              }} />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen mobile menu */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 99,
        background: 'rgba(10,10,10,0.97)', backdropFilter: 'blur(24px)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 8,
        opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none',
        transition: 'opacity 0.4s cubic-bezier(0.4,0,0.2,1)',
      }}>
        <div style={{
          width: open ? 40 : 0, height: 3, background: 'var(--accent)', borderRadius: 100,
          marginBottom: 32, transition: 'width 0.5s cubic-bezier(0.4,0,0.2,1) 0.2s',
        }} />

        {t.links.map(([href, label], i) => (
          href.startsWith('/') ? (
            <Link key={href} to={href} onClick={() => setOpen(false)} style={{
              color: 'var(--text)', fontSize: 'clamp(28px, 6vw, 42px)', fontWeight: 800,
              letterSpacing: '-0.03em', textDecoration: 'none', padding: '10px 0',
              opacity: open ? 1 : 0, transform: open ? 'translateY(0)' : 'translateY(20px)',
              transition: `opacity 0.4s ease ${0.15 + i * 0.06}s, transform 0.4s ease ${0.15 + i * 0.06}s, color 0.2s`,
            }}
              onMouseEnter={e => e.target.style.color = 'var(--accent)'}
              onMouseLeave={e => e.target.style.color = 'var(--text)'}
            >{label}</Link>
          ) : (
            <a key={href} href={href} onClick={() => setOpen(false)} style={{
              color: 'var(--text)', fontSize: 'clamp(28px, 6vw, 42px)', fontWeight: 800,
              letterSpacing: '-0.03em', textDecoration: 'none', padding: '10px 0',
              opacity: open ? 1 : 0, transform: open ? 'translateY(0)' : 'translateY(20px)',
              transition: `opacity 0.4s ease ${0.15 + i * 0.06}s, transform 0.4s ease ${0.15 + i * 0.06}s, color 0.2s`,
            }}
              onMouseEnter={e => e.target.style.color = 'var(--accent)'}
              onMouseLeave={e => e.target.style.color = 'var(--text)'}
            >{label}</a>
          )
        ))}

        <a href="#contato" onClick={() => setOpen(false)} style={{
          marginTop: 32, background: 'var(--accent)', color: '#000',
          padding: '14px 36px', borderRadius: 8, fontSize: 15, fontWeight: 800,
          textDecoration: 'none', letterSpacing: '0.02em',
          opacity: open ? 1 : 0, transform: open ? 'translateY(0)' : 'translateY(20px)',
          transition: `opacity 0.4s ease 0.5s, transform 0.4s ease 0.5s`,
        }}>
          {t.ctaMobile}
        </a>

        <div style={{
          position: 'absolute', bottom: 40, display: 'flex', gap: 24,
          opacity: open ? 0.5 : 0, transition: 'opacity 0.4s ease 0.6s',
        }}>
          <a href="https://instagram.com/ruckert_" target="_blank" rel="noopener noreferrer"
            style={{ fontSize: 12, color: 'var(--muted)', textDecoration: 'none' }}>@ruckert_</a>
          <a href="https://linkedin.com/in/ruckert" target="_blank" rel="noopener noreferrer"
            style={{ fontSize: 12, color: 'var(--muted)', textDecoration: 'none' }}>LinkedIn</a>
          <span style={{ fontSize: 12, color: 'var(--subtle)' }}>pe.ruckert@gmail.com</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .burger-btn { display: flex !important; }
          .lang-toggle-mobile { display: flex !important; }
        }
      `}</style>
    </>
  )
}
