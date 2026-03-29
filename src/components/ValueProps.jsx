const props = [
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="4" y="8" width="40" height="32" rx="4" stroke="var(--accent)" strokeWidth="2" />
        <path d="M4 16h40" stroke="var(--accent)" strokeWidth="2" />
        <circle cx="10" cy="12" r="1.5" fill="var(--accent)" />
        <circle cx="15" cy="12" r="1.5" fill="var(--accent)" />
        <circle cx="20" cy="12" r="1.5" fill="var(--accent)" />
        <path d="M12 24h8v8h-8z" stroke="var(--accent)" strokeWidth="1.5" />
        <path d="M24 24h12" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
        <path d="M24 28h8" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
        <path d="M24 32h10" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      </svg>
    ),
    title: 'Landing Pages de Alta Conversão',
    desc: 'Páginas otimizadas para capturar leads com formulários inteligentes, copy persuasiva e design focado em conversão.',
    badge: 'Em breve',
    placeholder: true,
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path d="M24 4L42 14v20L24 44 6 34V14L24 4z" stroke="var(--accent)" strokeWidth="2" />
        <path d="M24 4v40" stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 3" />
        <path d="M6 14l18 10 18-10" stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="24" cy="24" r="6" stroke="var(--accent)" strokeWidth="2" />
        <path d="M21 24l2 2 4-4" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Estrutura de Campanha',
    desc: 'Funis Meta Ads estruturados por nível de consciência — TOF, MOF e BOF com criativos específicos para cada etapa.',
    badge: null,
    placeholder: false,
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="6" y="6" width="36" height="36" rx="8" stroke="var(--accent)" strokeWidth="2" />
        <path d="M14 30l6-8 5 4 9-12" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="34" cy="14" r="3" fill="var(--accent)" opacity="0.3" />
        <circle cx="34" cy="14" r="1.5" fill="var(--accent)" />
      </svg>
    ),
    title: 'Criativos Escaláveis',
    desc: 'VSLs, UGC e estáticos produzidos com dados — cada variável testada, cada hook validado antes de escalar.',
    badge: 'Em breve',
    placeholder: true,
  },
]

export default function ValueProps() {
  return (
    <section style={{
      padding: '100px 32px',
      borderTop: '1px solid var(--border)',
      background: 'var(--card)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 16 }}>
            Nossa metodologia
          </p>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800,
            letterSpacing: '-0.03em', maxWidth: 600, margin: '0 auto',
          }}>
            Cada peça do funil{' '}
            <span style={{ color: 'var(--accent)' }}>otimizada.</span>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 24,
        }}>
          {props.map((p) => (
            <div key={p.title} style={{
              position: 'relative',
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 16,
              padding: '40px 32px',
              textAlign: 'center',
              transition: 'border-color 0.3s, transform 0.3s',
              overflow: 'hidden',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
                e.currentTarget.style.transform = 'translateY(-3px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              {/* Badge */}
              {p.badge && (
                <div style={{
                  position: 'absolute',
                  top: 16, right: 16,
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--border)',
                  padding: '3px 10px',
                  borderRadius: 100,
                }}>
                  {p.badge}
                </div>
              )}

              {/* Placeholder image area */}
              <div style={{
                width: '100%',
                height: 180,
                borderRadius: 12,
                background: p.placeholder
                  ? 'linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.02) 100%)'
                  : 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
                border: '1px dashed rgba(255,255,255,0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 28,
              }}>
                <div style={{ opacity: p.placeholder ? 0.5 : 0.8 }}>
                  {p.icon}
                </div>
              </div>

              <h3 style={{
                fontSize: 18, fontWeight: 800,
                letterSpacing: '-0.02em',
                marginBottom: 10,
                color: 'var(--text)',
              }}>
                {p.title}
              </h3>
              <p style={{
                fontSize: 13, color: 'var(--muted)',
                lineHeight: 1.6,
              }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom split section — process overview */}
        <div style={{
          marginTop: 80,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 2,
          borderRadius: 16,
          overflow: 'hidden',
          border: '1px solid var(--border)',
        }} className="value-split">
          {/* Left — visual placeholder */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, var(--bg) 100%)',
            padding: 48,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
            minHeight: 360,
          }}>
            {/* Funnel diagram SVG */}
            <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
              {/* TOF */}
              <rect x="20" y="20" width="160" height="40" rx="6" fill="rgba(255,255,255,0.06)" stroke="var(--accent)" strokeWidth="1.5" />
              <text x="100" y="44" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="700">TOPO — Alcance</text>

              {/* MOF */}
              <rect x="40" y="75" width="120" height="40" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
              <text x="100" y="99" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="12" fontWeight="700">MEIO — Engajamento</text>

              {/* BOF */}
              <rect x="60" y="130" width="80" height="40" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
              <text x="100" y="154" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="12" fontWeight="700">FUNDO — Lead</text>

              {/* Arrows */}
              <path d="M100 60v15" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              <path d="M100 115v15" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />

              {/* Conversion */}
              <rect x="70" y="180" width="60" height="16" rx="8" fill="var(--accent)" opacity="0.8" />
              <text x="100" y="191" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">CONVERSÃO</text>

              <path d="M100 170v10" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
            </svg>

            <div style={{
              fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'var(--subtle)', textAlign: 'center',
            }}>
              Estrutura de funil Meta Ads
            </div>
          </div>

          {/* Right — text */}
          <div style={{
            background: 'var(--bg)',
            padding: '48px 40px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}>
            <h3 style={{
              fontSize: 'clamp(24px, 3vw, 32px)', fontWeight: 800,
              letterSpacing: '-0.03em', lineHeight: 1.2,
              marginBottom: 16,
            }}>
              Montamos a estrutura certa para{' '}
              <span style={{ color: 'var(--accent)' }}>atrair leads qualificados</span>
            </h3>
            <p style={{
              fontSize: 14, color: 'var(--muted)', lineHeight: 1.7,
              marginBottom: 28,
            }}>
              Não trabalhamos com campanhas genéricas. Cada funil é construído
              por nível de consciência — do público frio ao lead quente — com
              criativos, copy e segmentação específicos para cada etapa.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                'Funil por nível de consciência (TOF → MOF → BOF)',
                'Criativos testados por etapa do funil',
                'Otimização de CPL com dados reais',
                'Integração com CRM para qualificação',
              ].map(item => (
                <div key={item} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  fontSize: 13, color: 'var(--text)',
                }}>
                  <div style={{
                    width: 20, height: 20, borderRadius: '50%',
                    background: 'rgba(255,255,255,0.06)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .value-split {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
