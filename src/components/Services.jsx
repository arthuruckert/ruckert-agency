import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations'

const mainServices = [
  {
    title: 'Gestao de Trafego Pago',
    subtitle: '(Engenharia de Performance)',
    desc: 'Estruturamos e gerenciamos suas campanhas Meta Ads com foco total em geracao de leads qualificados. Analisamos sua operacao, tracamos um plano estrategico sob medida e oferecemos suporte direto para escalar seus resultados.',
    bullets: [
      'Campanhas de formulario e conversao otimizadas',
      'Equipe especialista em Meta Ads e lead gen',
      'Gestao orientada a indicadores de negocio',
    ],
    accentColor: 'rgba(34,197,94',
  },
  {
    title: 'Social Media',
    subtitle: '(Gestao Estrategica de Redes)',
    desc: 'Construimos presenca digital que gera autoridade, engajamento e demanda organica. Planejamento de conteudo, identidade visual e posicionamento — tudo alinhado com a estrategia de performance.',
    bullets: [
      'Planejamento editorial e calendario de conteudo',
      'Criacao de posts, stories e reels estrategicos',
      'Posicionamento de marca e autoridade no nicho',
    ],
    accentColor: 'rgba(59,130,246',
  },
]

const cards = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
    title: 'Workshop de Criativos',
    desc: 'Aprenda a criar anuncios que realmente convertem — com conteudo estrategico, criativos que vendem e um funil de comunicacao otimizado para escalar resultados.',
    cta: 'Acesse agora',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: 'CRM e Automacoes',
    desc: 'LTV e rei. Retencao e a chave. Implementamos e operamos automacoes inteligentes para qualificar leads, nutrir contatos e aumentar conversao.',
  },
]

export default function Services() {
  const { lang } = useLanguage()
  const t = translations[lang].services

  return (
    <section id="services" style={{
      padding: '100px 32px',
      borderTop: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Headline */}
        <h2 style={{
          fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 900,
          letterSpacing: '-0.03em', lineHeight: 1.1,
          textAlign: 'center', marginBottom: 64,
          maxWidth: 800, margin: '0 auto 64px',
        }}>
          {t.headline1}{' '}
          <span style={{ color: 'var(--accent)', fontStyle: 'italic' }}>{t.headlineAccent}</span>
          <span style={{ color: 'var(--muted)', fontWeight: 400 }}>{t.headline2}</span>
        </h2>

        {/* 2 Main service cards side by side */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: 20,
          marginBottom: 20,
        }} className="services-main-grid">
          {t.main.map((s, idx) => (
            <div key={s.title} style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: 20,
              padding: 'clamp(32px, 4vw, 48px)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex', flexDirection: 'column',
            }}>
              {/* Subtle gradient accent */}
              <div style={{
                position: 'absolute', top: 0, right: 0,
                width: '60%', height: '100%',
                background: `radial-gradient(ellipse at 80% 50%, ${mainServices[idx]?.accentColor || 'rgba(34,197,94'},0.05) 0%, transparent 70%)`,
                pointerEvents: 'none',
              }} />

              <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{
                  fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 800,
                  letterSpacing: '-0.02em', marginBottom: 4,
                }}>
                  {s.title}
                </h3>
                <p style={{
                  fontSize: 13, color: 'var(--muted)', marginBottom: 24,
                  letterSpacing: '0.02em',
                }}>
                  {s.subtitle}
                </p>
                <p style={{
                  fontSize: 14, color: 'var(--muted)', lineHeight: 1.7,
                  marginBottom: 28,
                }}>
                  {s.desc}
                </p>

                <div style={{
                  display: 'flex', flexDirection: 'column', gap: 14,
                  marginBottom: 36, flex: 1,
                }}>
                  {s.bullets.map(b => (
                    <div key={b} style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      fontSize: 14, color: 'var(--text)', fontWeight: 500,
                    }}>
                      <span style={{
                        color: 'var(--accent)', fontWeight: 800, fontSize: 16,
                      }}>•</span>
                      {b}
                    </div>
                  ))}
                </div>

                <a href="#contato" style={{
                  display: 'inline-flex', alignItems: 'center',
                  padding: '14px 36px', borderRadius: 100,
                  background: idx === 0 ? 'var(--accent)' : 'transparent',
                  color: idx === 0 ? '#000' : 'var(--text)',
                  border: idx === 0 ? 'none' : '1px solid var(--border)',
                  fontSize: 14, fontWeight: 700, textDecoration: 'none',
                  transition: 'all 0.3s',
                  boxShadow: idx === 0 ? '0 0 20px rgba(34,197,94,0.15)' : 'none',
                  alignSelf: 'flex-start',
                }}
                  onMouseEnter={e => {
                    if (idx === 0) {
                      e.currentTarget.style.boxShadow = '0 0 30px rgba(34,197,94,0.3)'
                    } else {
                      e.currentTarget.style.borderColor = 'var(--accent)'
                      e.currentTarget.style.color = 'var(--accent)'
                    }
                    e.currentTarget.style.transform = 'translateY(-1px)'
                  }}
                  onMouseLeave={e => {
                    if (idx === 0) {
                      e.currentTarget.style.boxShadow = '0 0 20px rgba(34,197,94,0.15)'
                    } else {
                      e.currentTarget.style.borderColor = 'var(--border)'
                      e.currentTarget.style.color = 'var(--text)'
                    }
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  {t.learnMore}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Landing Page full-width card */}
        <div style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          padding: '32px 36px',
          marginBottom: 16,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 32, flexWrap: 'wrap',
          transition: 'border-color 0.3s, transform 0.3s',
          position: 'relative', overflow: 'hidden',
        }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
            e.currentTarget.style.transform = 'translateY(-2px)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'var(--border)'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
        >
          <div style={{
            position: 'absolute', top: 0, right: 0,
            width: '40%', height: '100%',
            background: 'radial-gradient(ellipse at 90% 50%, rgba(168,85,247,0.04) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{ flex: 1, minWidth: 280, position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: 'rgba(168,85,247,0.08)',
                border: '1px solid rgba(168,85,247,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(168,85,247,0.9)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path d="M8 21h8M12 17v4" />
                </svg>
              </div>
              <h4 style={{
                fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em',
              }}>
                {t.landingPage.title}
              </h4>
            </div>
            <p style={{
              fontSize: 13, color: 'var(--muted)', lineHeight: 1.6,
              maxWidth: 600,
            }}>
              {t.landingPage.desc}
            </p>
          </div>
          <a href="#contato" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '12px 24px', borderRadius: 100,
            border: '1px solid var(--border)', color: 'var(--text)',
            fontSize: 13, fontWeight: 600, textDecoration: 'none',
            transition: 'all 0.3s', flexShrink: 0,
          }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(168,85,247,0.6)'
              e.currentTarget.style.color = 'rgba(168,85,247,0.9)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text)'
            }}
          >
            {t.learnMore}
          </a>
        </div>

        {/* 2 smaller cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 16,
        }}>
          {t.cards.map((c, ci) => (
            <div key={c.title} style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: 16,
              padding: '32px 28px',
              display: 'flex', flexDirection: 'column',
              transition: 'border-color 0.3s, transform 0.3s',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: 'rgba(34,197,94,0.08)',
                border: '1px solid rgba(34,197,94,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 20,
              }}>
                {cards[ci]?.icon}
              </div>
              <h4 style={{
                fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em',
                marginBottom: 10,
              }}>
                {c.title}
              </h4>
              <p style={{
                fontSize: 13, color: 'var(--muted)', lineHeight: 1.6,
                marginBottom: 24, flex: 1,
              }}>
                {c.desc}
              </p>
              <a href="#contato" style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '12px 24px', borderRadius: 100,
                border: '1px solid var(--border)', color: 'var(--text)',
                fontSize: 13, fontWeight: 600, textDecoration: 'none',
                transition: 'all 0.3s', alignSelf: 'flex-start',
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
                {c.cta || t.learnMore}
              </a>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .services-main-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
