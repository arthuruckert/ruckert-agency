import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations'

const MAILTO = 'mailto:pe.ruckert@gmail.com?subject=Proposta%20%C2%B7%20Meta%20Ads&body=Olá%20equipe%20Rückert%2C%0A%0AGostaria%20de%20conversar%20sobre%20um%20projeto.%0A%0AMeu%20nome%3A%0AMinha%20empresa%3A%0ADescrição%3A%0A%0AAguardo%20retorno!'

export default function Contact() {
  const { lang } = useLanguage()
  const t = translations[lang].contact

  return (
    <section id="contact" style={{
      padding: '120px 32px',
      borderTop: '1px solid var(--border)',
      textAlign: 'center',
    }}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>

        <p style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 24 }}>
          {t.label}
        </p>

        <h2 style={{
          fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 900,
          letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 24,
        }}>
          {t.headline1}{' '}
          <span style={{ color: 'var(--accent)' }}>{t.headlineAccent}</span>
        </h2>

        <p style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 48 }}>
          {t.desc}
        </p>

        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href={MAILTO}
            style={{
              background: 'var(--accent)', color: '#000', padding: '16px 32px',
              borderRadius: 8, fontSize: 15, fontWeight: 700,
              boxShadow: '0 0 20px rgba(34,197,94,0.2)',
              textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8,
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            {t.email}
          </a>
          <a
            href="https://instagram.com/ruckert_"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              border: '1px solid var(--border)', color: 'var(--muted)',
              padding: '16px 32px', borderRadius: 8, fontSize: 15, fontWeight: 500,
              textDecoration: 'none', transition: 'color 0.2s, border-color 0.2s',
              display: 'inline-flex', alignItems: 'center', gap: 8,
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
            </svg>
            @ruckert_
          </a>
          <a
            href="https://www.linkedin.com/in/ruckert"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              border: '1px solid var(--border)', color: 'var(--muted)',
              padding: '16px 32px', borderRadius: 8, fontSize: 15, fontWeight: 500,
              textDecoration: 'none', transition: 'color 0.2s, border-color 0.2s',
              display: 'inline-flex', alignItems: 'center', gap: 8,
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
