const metrics = [
  {
    value: '79%',
    label: 'Redução de CPL',
    brand: 'KS Metais',
    tag: 'B2B Industrial',
    logo: '/assets/img/ks_logo.png',
    logoBg: '#f5f5f5',
    color: '#22c55e',
  },
  {
    value: 'ROAS 19x',
    label: 'Retorno sobre investimento',
    brand: 'Bloom → Loum',
    tag: 'Moda Feminina',
    logo: '/assets/img/bloom_2000_image-1-1.png',
    logoBg: '#593222',
    color: '#8b5cf6',
  },
  {
    value: 'R$686K',
    label: 'Em conversões registradas',
    brand: 'Bloom → Loum',
    tag: 'Meta Ads',
    logo: '/assets/img/bloom_2000_image-1-1.png',
    logoBg: '#593222',
    color: '#8b5cf6',
  },
  {
    value: '$1,34',
    label: 'Melhor CPL B2B alcançado',
    brand: 'Rotoplast',
    tag: 'Industrial',
    logo: '/assets/img/image-21-1.png',
    logoBg: '#1a1a2e',
    color: '#6366f1',
  },
  {
    value: '0 → 500',
    label: 'Assinaturas SaaS',
    brand: 'Pick My Brain',
    tag: 'Silicon Valley',
    logo: '/assets/img/image-10-1.png',
    logoBg: '#0f172a',
    color: '#2563eb',
  },
  {
    value: 'ROAS 10x',
    label: 'E-commerce de moda',
    brand: 'MOSSY',
    tag: 'R$30K → R$180K/mês',
    logo: '/assets/img/image-15-1.png',
    logoBg: '#1a1a1a',
    color: '#10b981',
  },
  {
    value: '19,8M',
    label: 'Views orgânicos',
    brand: 'Negãozin',
    tag: '868K TikTok',
    logo: '/assets/img/negaozin.jpg',
    logoBg: '#1a1a1a',
    color: '#06b6d4',
    round: true,
  },
  {
    value: '$200K+',
    label: 'Adspend mensal no pico',
    brand: 'Portfólio',
    tag: 'Consolidado',
    logo: null,
    logoBg: 'rgba(255,255,255,0.06)',
    color: '#f59e0b',
  },
  {
    value: '50+',
    label: 'Marcas atendidas',
    brand: 'Global',
    tag: 'Brasil, EUA e Europa',
    logo: null,
    logoBg: 'rgba(255,255,255,0.06)',
    color: '#ec4899',
  },
]

export default function Results() {
  return (
    <section id="results" style={{ padding: '100px 32px', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div style={{ marginBottom: 64 }}>
          <p style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 16 }}>
            Números reais
          </p>
          <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 700, letterSpacing: '-0.03em' }}>
            Resultado que você mostra pro sócio.
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 20,
        }}>
          {metrics.map((m) => (
            <div key={m.label} style={{
              padding: '32px 28px',
              borderRadius: 16,
              border: '1px solid var(--border)',
              background: 'rgba(255,255,255,0.02)',
              transition: 'all 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                e.currentTarget.style.transform = 'translateY(-3px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              {/* Brand header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 20,
                paddingBottom: 16,
                borderBottom: '1px solid var(--border)',
              }}>
                <div style={{
                  width: 34, height: 34,
                  borderRadius: m.round ? '50%' : 8,
                  background: m.logoBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  flexShrink: 0,
                }}>
                  {m.logo ? (
                    <img
                      src={m.logo}
                      alt={m.brand}
                      style={{
                        width: m.round ? '100%' : '75%',
                        height: m.round ? '100%' : '75%',
                        objectFit: m.round ? 'cover' : 'contain',
                      }}
                      onError={e => { e.target.style.display = 'none' }}
                    />
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={m.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2L2 7l10 5 10-5-10-5z" />
                      <path d="M2 17l10 5 10-5" />
                      <path d="M2 12l10 5 10-5" />
                    </svg>
                  )}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{
                    fontSize: 13, fontWeight: 700,
                    color: 'var(--text)',
                    fontFamily: "'Syne', sans-serif",
                    letterSpacing: '-0.01em',
                    lineHeight: 1.2,
                  }}>
                    {m.brand}
                  </div>
                  <div style={{
                    fontSize: 10, color: 'var(--muted)',
                    letterSpacing: '0.06em', textTransform: 'uppercase',
                    fontFamily: "'JetBrains Mono', monospace",
                    marginTop: 1,
                  }}>
                    {m.tag}
                  </div>
                </div>
              </div>

              {/* Metric */}
              <div style={{
                fontSize: 'clamp(30px, 3.5vw, 42px)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: m.color,
                lineHeight: 1.1,
                fontFamily: "'JetBrains Mono', monospace",
                textShadow: `0 0 25px ${m.color}33`,
              }}>
                {m.value}
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', marginTop: 14 }}>
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #results > div > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
