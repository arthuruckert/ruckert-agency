import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations'

export default function BigNumbers() {
  const { lang } = useLanguage()
  const t = translations[lang].bigNumbers
  return (
    <section style={{
      padding: '80px 32px',
      borderTop: '1px solid var(--border)',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 4,
      }} className="bignums-grid">
        {/* 150+ Marcas */}
        <div style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          padding: 'clamp(32px, 4vw, 56px)',
        }}>
          <div style={{
            fontSize: 'clamp(64px, 10vw, 120px)',
            fontWeight: 300,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: 'var(--text)',
            marginBottom: 12,
          }}>
            150<span style={{ color: 'var(--accent)' }}>+</span>
          </div>
          <p style={{
            fontSize: 'clamp(14px, 1.5vw, 18px)',
            color: 'var(--muted)',
            fontWeight: 400,
          }}>
            {t.brands}
          </p>
        </div>

        {/* $2M+ em Ads */}
        <div style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          padding: 'clamp(32px, 4vw, 56px)',
        }}>
          <div style={{
            fontSize: 'clamp(64px, 10vw, 120px)',
            fontWeight: 300,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: 'var(--text)',
            marginBottom: 12,
          }}>
            USD 2M<span style={{ color: 'var(--accent)' }}>+</span>
          </div>
          <p style={{
            fontSize: 'clamp(14px, 1.5vw, 18px)',
            color: 'var(--muted)',
            fontWeight: 400,
          }}>
            {t.invested}
          </p>
        </div>

        {/* $200K+/mes */}
        <div style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          padding: 'clamp(32px, 4vw, 56px)',
        }}>
          <div style={{
            fontSize: 'clamp(64px, 10vw, 120px)',
            fontWeight: 300,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: 'var(--text)',
            marginBottom: 12,
          }}>
            USD 200K<span style={{ color: 'var(--accent)' }}>+</span>
          </div>
          <p style={{
            fontSize: 'clamp(14px, 1.5vw, 18px)',
            color: 'var(--muted)',
            fontWeight: 400,
          }}>
            {t.managed}
          </p>
        </div>

        {/* Meta Business Partner */}
        <div style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          padding: 'clamp(32px, 4vw, 56px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 20,
            marginBottom: 16,
          }}>
            <div style={{
              fontSize: 'clamp(28px, 4vw, 42px)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              color: 'var(--text)',
            }}>
              Meta<br />Business<br />Partner
            </div>
            {/* Meta logo */}
            <img
              src="/assets/img/logos/meta-partner.avif"
              alt="Meta Business Partner"
              style={{
                width: 72, height: 72,
                objectFit: 'contain',
                flexShrink: 0,
              }}
            />
          </div>
          <p style={{
            fontSize: 13,
            color: 'var(--muted)',
            lineHeight: 1.6,
          }}>
            {t.metaDesc}
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .bignums-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
