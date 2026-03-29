import { useState } from 'react'

const cases = [
  {
    id: 'orthoderme',
    brand: 'OrthoDerme',
    tag: 'Fisioterapia & Estética',
    location: 'São Leopoldo, RS',
    description: 'Clínica da performance, autoestima e recuperação.',
    stats: [
      { value: '+150', label: 'Leads/mês' },
      { value: '+30K', label: 'Faturamento mensal' },
      { value: '+27%', label: 'Crescimento anual' },
      { value: '+100K', label: 'Views mensais' },
    ],
    before: '/assets/img/cases/orthoderme-before.png',
    after: [
      '/assets/img/cases/orthoderme-p1.png',
      '/assets/img/cases/orthoderme-p2.png',
      '/assets/img/cases/orthoderme-p3.png',
      '/assets/img/cases/orthoderme-p4.png',
      '/assets/img/cases/orthoderme-p5.png',
      '/assets/img/cases/orthoderme-p6.png',
      '/assets/img/cases/orthoderme-p7.png',
      '/assets/img/cases/orthoderme-p8.png',
      '/assets/img/cases/orthoderme-p9.png',
    ],
    color: '#22c55e',
  },
  {
    id: 'uneworld',
    brand: 'Une World Viagens',
    tag: 'Turismo & Viagens',
    location: 'Brasil',
    description: 'Agência de viagens referência no mercado.',
    stats: [
      { value: '+USD250K', label: 'Black November' },
      { value: '+30%', label: 'Vendas Black' },
      { value: '+75K', label: 'Views mensais' },
    ],
    before: null,
    after: [
      '/assets/img/cases/uneworld-p1.png',
      '/assets/img/cases/uneworld-p2.png',
      '/assets/img/cases/uneworld-p3.png',
      '/assets/img/cases/uneworld-p4.png',
      '/assets/img/cases/uneworld-p5.png',
      '/assets/img/cases/uneworld-p6.png',
      '/assets/img/cases/uneworld-p7.png',
      '/assets/img/cases/uneworld-p8.png',
      '/assets/img/cases/uneworld-p9.png',
    ],
    color: '#2563eb',
  },
  {
    id: 'seriabello',
    brand: 'Seria Bello & Vigano',
    tag: 'Advocacia',
    location: 'Brasil',
    description: 'Escritório de advocacia com foco em autoridade digital.',
    stats: [],
    before: null,
    after: [
      '/assets/img/cases/seriabello-p1.png',
      '/assets/img/cases/seriabello-p2.png',
      '/assets/img/cases/seriabello-p3.png',
      '/assets/img/cases/seriabello-p4.png',
      '/assets/img/cases/seriabello-p5.png',
      '/assets/img/cases/seriabello-p6.png',
      '/assets/img/cases/seriabello-p7.png',
      '/assets/img/cases/seriabello-p8.png',
      '/assets/img/cases/seriabello-p9.png',
    ],
    color: '#8b5cf6',
  },
  {
    id: 'nutrifit',
    brand: 'Marcos Portal',
    tag: 'Nutrição & Saúde',
    location: 'Brasil',
    description: 'Nutricionista com posicionamento premium nas redes.',
    stats: [],
    before: null,
    after: [
      '/assets/img/cases/nutrifit-p1.png',
      '/assets/img/cases/nutrifit-p2.png',
      '/assets/img/cases/nutrifit-p3.png',
      '/assets/img/cases/nutrifit-p4.png',
      '/assets/img/cases/nutrifit-p5.png',
      '/assets/img/cases/nutrifit-p6.png',
      '/assets/img/cases/nutrifit-p7.png',
      '/assets/img/cases/nutrifit-p8.png',
      '/assets/img/cases/nutrifit-p9.png',
    ],
    color: '#10b981',
  },
]

function FeedGrid({ images, onImageClick }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 3,
      borderRadius: 12,
      overflow: 'hidden',
    }}>
      {images.map((src, i) => (
        <div
          key={i}
          style={{
            aspectRatio: '1',
            overflow: 'hidden',
            cursor: 'pointer',
            position: 'relative',
          }}
          onClick={() => onImageClick(src)}
        >
          <img
            src={src}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              transition: 'transform 0.3s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            onError={e => { e.target.style.background = '#1a1a1a' }}
          />
        </div>
      ))}
    </div>
  )
}

export default function SocialMediaCases() {
  const [activeCase, setActiveCase] = useState(0)
  const [expanded, setExpanded] = useState(null)
  const current = cases[activeCase]

  return (
    <section id="social-cases" style={{
      padding: '100px 32px',
      borderTop: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 56 }}>
          <p style={{
            fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--muted)', marginBottom: 16,
          }}>
            Social Media
          </p>
          <h2 style={{
            fontSize: 'clamp(28px, 3.5vw, 44px)',
            fontWeight: 800, letterSpacing: '-0.03em',
          }}>
            Feeds que{' '}
            <span style={{ color: 'var(--accent)' }}>
              posicionam marcas.
            </span>
          </h2>
          <p style={{
            fontSize: 15, color: 'var(--muted)', marginTop: 12,
            maxWidth: 520, lineHeight: 1.6,
          }}>
            Gestão completa de redes sociais: estratégia, conteúdo, design e resultados reais.
          </p>
        </div>

        {/* Brand tabs */}
        <div style={{
          display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 40,
        }}>
          {cases.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActiveCase(i)}
              style={{
                padding: '10px 20px',
                borderRadius: 100,
                border: `1px solid ${i === activeCase ? c.color + '55' : 'var(--border)'}`,
                background: i === activeCase ? c.color + '15' : 'transparent',
                color: i === activeCase ? '#fff' : 'var(--muted)',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                letterSpacing: '0.01em',
              }}
            >
              {c.brand}
            </button>
          ))}
        </div>

        {/* Case content */}
        <div
          key={current.id}
          style={{
            display: 'grid',
            gridTemplateColumns: current.before ? '1fr 1fr' : '1fr',
            gap: 32,
            animation: 'smCaseFadeIn 0.4s ease',
          }}
          className="sm-case-grid"
        >
          {/* Before (if available) */}
          {current.before && (
            <div>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                marginBottom: 16,
                padding: '6px 14px',
                borderRadius: 100,
                background: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.2)',
              }}>
                <div style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: '#ef4444',
                }} />
                <span style={{
                  fontSize: 11, fontWeight: 700, color: '#ef4444',
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                }}>
                  Antes
                </span>
              </div>
              <div
                style={{
                  borderRadius: 16,
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                  cursor: 'pointer',
                  transition: 'border-color 0.3s',
                }}
                onClick={() => setExpanded(current.before)}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(239,68,68,0.3)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <img
                  src={current.before}
                  alt={`${current.brand} - Antes`}
                  style={{
                    width: '100%',
                    display: 'block',
                  }}
                />
              </div>
            </div>
          )}

          {/* After feed grid */}
          <div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              marginBottom: 16,
              padding: '6px 14px',
              borderRadius: 100,
              background: `${current.color}15`,
              border: `1px solid ${current.color}33`,
            }}>
              <div style={{
                width: 6, height: 6, borderRadius: '50%',
                background: current.color,
              }} />
              <span style={{
                fontSize: 11, fontWeight: 700, color: current.color,
                letterSpacing: '0.08em', textTransform: 'uppercase',
              }}>
                {current.before ? 'Depois' : 'Feed atual'}
              </span>
            </div>

            {/* Instagram-like feed frame */}
            <div style={{
              borderRadius: 16,
              overflow: 'hidden',
              border: '1px solid var(--border)',
              background: 'var(--card)',
            }}>
              {/* Profile header */}
              <div style={{
                padding: '16px 20px',
                display: 'flex', alignItems: 'center', gap: 14,
                borderBottom: '1px solid var(--border)',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: `linear-gradient(135deg, ${current.color}, ${current.color}88)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 16, fontWeight: 800, color: '#fff',
                }}>
                  {current.brand[0]}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>
                    {current.brand}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                    {current.tag} · {current.location}
                  </div>
                </div>
              </div>

              {/* Feed grid */}
              <FeedGrid images={current.after} onImageClick={setExpanded} />
            </div>
          </div>
        </div>

        {/* Stats bar */}
        {current.stats.length > 0 && (
          <div style={{
            display: 'flex',
            gap: 0,
            marginTop: 32,
            borderRadius: 14,
            overflow: 'hidden',
            border: '1px solid var(--border)',
          }}>
            {current.stats.map((s, i) => (
              <div key={i} style={{
                flex: 1,
                padding: '24px 20px',
                textAlign: 'center',
                borderRight: i < current.stats.length - 1 ? '1px solid var(--border)' : 'none',
                background: 'var(--card)',
              }}>
                <div style={{
                  fontSize: 'clamp(20px, 2.5vw, 28px)',
                  fontWeight: 900,
                  color: current.color,
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                  marginBottom: 6,
                }}>
                  {s.value}
                </div>
                <div style={{
                  fontSize: 11,
                  color: 'var(--muted)',
                  letterSpacing: '0.02em',
                }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quote */}
        <div style={{
          marginTop: 32,
          padding: '24px 28px',
          borderRadius: 14,
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid var(--border)',
          textAlign: 'center',
        }}>
          <p style={{
            fontSize: 15, color: 'var(--muted)', lineHeight: 1.6,
            fontStyle: 'italic', maxWidth: 600, margin: '0 auto',
          }}>
            {current.description}
            <br />
            <span style={{ color: 'var(--text)', fontWeight: 600, fontStyle: 'normal', fontSize: 13 }}>
              Esse é o efeito de ações estratégicas.
            </span>
          </p>
        </div>
      </div>

      {/* Lightbox */}
      {expanded && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 10000,
            background: 'rgba(5,5,8,0.92)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 24, cursor: 'pointer',
            animation: 'smCaseFadeIn 0.25s ease',
          }}
          onClick={() => setExpanded(null)}
        >
          <button
            onClick={() => setExpanded(null)}
            style={{
              position: 'absolute', top: 24, right: 24,
              width: 44, height: 44, borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#fff', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6L6 18" /><path d="M6 6l12 12" />
            </svg>
          </button>
          <img
            src={expanded}
            alt=""
            style={{
              maxHeight: '85vh', maxWidth: '90vw',
              objectFit: 'contain', borderRadius: 12,
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 20px 80px rgba(0,0,0,0.6)',
            }}
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}

      <style>{`
        @keyframes smCaseFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 700px) {
          .sm-case-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
