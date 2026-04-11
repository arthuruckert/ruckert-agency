import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations'

const cases = [
  {
    brand: 'KS Metais',
    tag: 'B2B · Lead Gen',
    logo: '/assets/img/ks_logo.png',
    logoBg: '#f5f5f5',
    accent: '#22c55e',
    headline: '79% de redução no CPL em 30 dias.',
    summary: 'Valmor chegou pagando $10 por lead no WhatsApp. Em 30 dias, reduzimos o CPL para $2,24 com criativos educativos e segmentação refinada.',
    screenshot: '/assets/img/image-8-1.png',
    metrics: [
      { label: 'CPL Antes', value: '$10.00' },
      { label: 'CPL Depois', value: '$2.24', highlight: true },
      { label: 'Leads / mês', value: '381' },
      { label: 'Investido', value: '$852' },
    ],
    badge: '↓79% CPL',
  },
  {
    brand: 'Bloom → Loum',
    tag: 'E-commerce · Moda',
    logo: '/assets/img/bloom_2000_image-1-1.png',
    logoBg: '#593222',
    accent: '#8b5cf6',
    headline: 'ROAS 19x com R$686K em conversões.',
    summary: 'Marca de moda feminina que passou por rebranding completo. Mantivemos ROAS 19x durante a transição, com R$686K em conversões diretas.',
    screenshot: '/assets/img/bloom_2007_image-5-2.png',
    metrics: [
      { label: 'ROAS', value: '19x', highlight: true },
      { label: 'Conversões', value: 'R$686K' },
      { label: 'Mercados', value: 'BR + PT' },
      { label: 'Período', value: '2 anos' },
    ],
    badge: 'ROAS 19x',
  },
  {
    brand: 'Casa Tropical',
    tag: 'Moda Premium',
    logo: '/assets/img/image-5-1.png',
    logoBg: '#e79388',
    accent: '#ec4899',
    headline: 'ROAS 6x + collab com Saint Laurent.',
    summary: 'Marca premium que cresceu de 7K para 32K seguidores com tráfego pago estratégico. ROAS 6x com conversão direta e posicionamento que atraiu collab com Saint Laurent.',
    screenshot: '/assets/img/ct/meta_manager.png',
    metrics: [
      { label: 'ROAS', value: '6x', highlight: true },
      { label: 'Seguidores', value: '32K' },
      { label: 'CPA', value: 'R$0,71' },
      { label: 'Mercados', value: 'BR + PT' },
    ],
    badge: 'ROAS 6x',
  },
]

export default function ResultsProof() {
  const [expanded, setExpanded] = useState(null)
  const { lang } = useLanguage()
  const t = translations[lang].resultsProof

  return (
    <section id="results" style={{
      padding: 'clamp(60px, 8vw, 100px) clamp(16px, 4vw, 32px)',
      borderTop: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>

        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <p style={{
            fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--muted)', marginBottom: 16,
          }}>
            {t.label}
          </p>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800,
            letterSpacing: '-0.03em',
          }}>
            {t.headline.split('Meta Ads Manager.')[0]}
            <span style={{ color: 'var(--accent)' }}>Meta Ads Manager.</span>
          </h2>
          <p style={{
            fontSize: 15, color: 'var(--muted)', lineHeight: 1.6,
            marginTop: 16,
          }}>
            {t.sub}
          </p>
        </div>

        {/* Stacked blocks */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {cases.map((c, i) => (
            <div
              key={i}
              className="proof-block"
              style={{
                background: 'var(--card)',
                border: `1px solid ${c.accent}20`,
                borderRadius: 20,
                overflow: 'hidden',
                transition: 'border-color 0.3s, transform 0.3s',
              }}
            >
              {/* Header bar */}
              <div style={{
                padding: '24px 32px',
                display: 'flex', alignItems: 'center', gap: 16,
                borderBottom: '1px solid var(--border)',
                flexWrap: 'wrap',
              }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: c.logoBg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  overflow: 'hidden', flexShrink: 0,
                }}>
                  <img src={c.logo} alt={c.brand} style={{
                    width: '75%', height: '75%', objectFit: 'contain',
                  }} onError={e => { e.target.style.display = 'none' }} />
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.01em' }}>
                    {c.brand}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginTop: 2 }}>
                    {c.tag}
                  </div>
                </div>
                <div style={{
                  background: `${c.accent}15`,
                  border: `1px solid ${c.accent}30`,
                  borderRadius: 100, padding: '6px 16px',
                  fontSize: 13, fontWeight: 800, color: c.accent,
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: '-0.02em',
                }}>
                  {c.badge}
                </div>
              </div>

              {/* Content: text left + screenshot right */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 0,
              }} className="proof-block-content">
                {/* Text side */}
                <div style={{
                  padding: '32px 32px',
                  display: 'flex', flexDirection: 'column', justifyContent: 'center',
                }}>
                  <h3 style={{
                    fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 900,
                    letterSpacing: '-0.03em', lineHeight: 1.15,
                    marginBottom: 16, color: 'var(--text)',
                  }}>
                    {c.headline}
                  </h3>
                  <p style={{
                    fontSize: 14, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 24,
                  }}>
                    {c.summary}
                  </p>

                  {/* Metric pills */}
                  <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10,
                  }}>
                    {c.metrics.map((m, j) => (
                      <div key={j} style={{
                        background: 'rgba(255,255,255,0.02)',
                        border: '1px solid var(--border)',
                        borderRadius: 10, padding: '12px 14px',
                      }}>
                        <div style={{
                          fontSize: 10, color: 'var(--muted)',
                          letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4,
                        }}>{m.label}</div>
                        <div style={{
                          fontSize: 20, fontWeight: 900, letterSpacing: '-0.03em',
                          color: m.highlight ? c.accent : 'var(--text)',
                        }}>{m.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Screenshot side */}
                <div
                  style={{
                    padding: 20,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: `linear-gradient(135deg, ${c.accent}08 0%, transparent 100%)`,
                    cursor: 'pointer',
                    position: 'relative',
                  }}
                  onClick={() => setExpanded(i)}
                >
                  <div style={{
                    borderRadius: 12, overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.06)',
                    boxShadow: `0 8px 32px ${c.accent}10`,
                    maxHeight: 320,
                  }}>
                    <img
                      src={c.screenshot}
                      alt={c.brand}
                      style={{
                        width: '100%', display: 'block', objectFit: 'cover',
                        maxHeight: 320,
                      }}
                      onError={e => { e.target.parentElement.style.display = 'none' }}
                    />
                  </div>
                  {/* Expand hint */}
                  <div style={{
                    position: 'absolute', bottom: 28, right: 28,
                    width: 36, height: 36, borderRadius: 10,
                    background: 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: '1px solid rgba(255,255,255,0.1)',
                    opacity: 0.7, transition: 'opacity 0.2s',
                  }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 3h6v6" /><path d="M9 21H3v-6" />
                      <path d="M21 3l-7 7" /><path d="M3 21l7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {expanded !== null && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 10000,
            background: 'rgba(5,5,8,0.92)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            padding: 24, cursor: 'pointer',
            animation: 'proofLightboxIn 0.3s ease',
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
              zIndex: 10001,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6L6 18" /><path d="M6 6l12 12" />
            </svg>
          </button>

          <div style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 8,
              background: cases[expanded].logoBg,
              display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
            }}>
              <img src={cases[expanded].logo} alt="" style={{ width: '75%', height: '75%', objectFit: 'contain' }} />
            </div>
            <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)' }}>{cases[expanded].brand}</span>
            <span style={{
              fontSize: 12, fontWeight: 800, color: cases[expanded].accent,
              background: `${cases[expanded].accent}15`,
              border: `1px solid ${cases[expanded].accent}30`,
              padding: '4px 12px', borderRadius: 100,
            }}>{cases[expanded].badge}</span>
          </div>

          <img
            src={cases[expanded].screenshot}
            alt={cases[expanded].brand}
            style={{
              maxHeight: '75vh', maxWidth: '90vw',
              objectFit: 'contain', borderRadius: 12,
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 20px 80px rgba(0,0,0,0.6)',
            }}
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}

      <style>{`
        @keyframes proofLightboxIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .proof-block {
          transition: border-color 0.3s, transform 0.3s;
        }
        .proof-block:hover {
          transform: translateY(-2px);
          border-color: rgba(255,255,255,0.12) !important;
        }
        @media (max-width: 768px) {
          .proof-block-content {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
