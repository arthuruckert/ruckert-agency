import { useState } from 'react'

const prints = [
  {
    src: '/assets/img/image-8-1.png',
    logo: '/assets/img/ks_logo.png',
    label: 'KS Metais · CPL $1,50 · 381 leads em 30 dias',
    tag: 'B2B · Lead Gen',
    brand: 'KS Metais',
    metric: '↓79% CPL',
    accent: '#22c55e',
    logoBg: '#f5f5f5',
  },
  {
    src: '/assets/img/bloom_2007_image-5-2.png',
    logo: '/assets/img/bloom_2000_image-1-1.png',
    label: 'Bloom → Loum · ROAS 19x · R$686K em conversões',
    tag: 'E-commerce · Moda',
    brand: 'Bloom → Loum',
    metric: 'ROAS 19x',
    accent: '#8b5cf6',
    logoBg: '#593222',
  },
  {
    src: '/assets/img/ct/meta_manager.png',
    logo: '/assets/img/image-5-1.png',
    label: 'Casa Tropical · ROAS 6x · Conversão direta',
    tag: 'Moda Premium',
    brand: 'Casa Tropical',
    metric: 'ROAS 6x',
    accent: '#ec4899',
    logoBg: '#e79388',
  },
]

export default function ResultsProof() {
  const [expanded, setExpanded] = useState(null)

  return (
    <section style={{
      padding: '100px 32px',
      borderTop: '1px solid var(--border)',
      background: 'var(--card)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div style={{ marginBottom: 64 }}>
          <p style={{
            fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--muted)', marginBottom: 16,
          }}>
            Prova real
          </p>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800,
            letterSpacing: '-0.03em', maxWidth: 600,
          }}>
            Prints direto do Meta Ads Manager.
          </h2>
          <p style={{
            fontSize: 15, color: 'var(--muted)', lineHeight: 1.6,
            marginTop: 16, maxWidth: 480,
          }}>
            Sem edição, sem filtro. Resultados reais de campanhas reais.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 20,
        }}>
          {prints.map((p, i) => (
            <div
              key={i}
              className="proof-card"
              style={{
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 16,
                overflow: 'hidden',
                cursor: 'pointer',
              }}
              onClick={() => setExpanded(i)}
            >
              {/* Logo / brand header */}
              <div style={{
                padding: '28px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                borderBottom: '1px solid var(--border)',
              }}>
                <div style={{
                  width: 52, height: 52,
                  borderRadius: 12,
                  background: p.logoBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  flexShrink: 0,
                }}>
                  <img
                    src={p.logo}
                    alt={p.brand}
                    style={{
                      width: '80%', height: '80%',
                      objectFit: 'contain',
                    }}
                    onError={e => { e.target.style.display = 'none' }}
                  />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{
                    fontSize: 16, fontWeight: 800,
                    color: 'var(--text)',
                    fontFamily: "'Syne', sans-serif",
                    letterSpacing: '-0.01em',
                  }}>
                    {p.brand}
                  </div>
                  <div style={{
                    fontSize: 10, color: 'var(--muted)',
                    letterSpacing: '0.08em', textTransform: 'uppercase',
                    fontFamily: "'JetBrains Mono', monospace",
                    marginTop: 2,
                  }}>
                    {p.tag}
                  </div>
                </div>
                <div style={{
                  marginLeft: 'auto',
                  background: `${p.accent}15`,
                  border: `1px solid ${p.accent}30`,
                  borderRadius: 100,
                  padding: '5px 12px',
                  fontSize: 12, fontWeight: 800,
                  color: p.accent,
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: '-0.02em',
                  whiteSpace: 'nowrap',
                }}>
                  {p.metric}
                </div>
              </div>

              {/* Meta Ads screenshot */}
              <div style={{ padding: 12, position: 'relative' }}>
                <div style={{
                  borderRadius: 10,
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.06)',
                  position: 'relative',
                }}>
                  <img
                    src={p.src}
                    alt={p.label}
                    style={{
                      width: '100%',
                      display: 'block',
                      opacity: 0.9,
                    }}
                    onError={e => { e.target.parentElement.style.display = 'none' }}
                  />
                  {/* Hover overlay */}
                  <div className="proof-overlay" style={{
                    position: 'absolute', inset: 0,
                    background: 'rgba(0,0,0,0.4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    opacity: 0, transition: 'opacity 0.3s ease',
                  }}>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: 8,
                      background: 'rgba(255,255,255,0.12)',
                      backdropFilter: 'blur(8px)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: 100,
                      padding: '8px 18px',
                      fontSize: 12, fontWeight: 700,
                      color: '#fff',
                    }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 3h6v6" /><path d="M9 21H3v-6" />
                        <path d="M21 3l-7 7" /><path d="M3 21l7-7" />
                      </svg>
                      Ver print completo
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div style={{ padding: '4px 16px 18px' }}>
                <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.5 }}>
                  {p.label}
                </p>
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
            animation: 'lightboxIn 0.3s ease',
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

          {/* Brand label */}
          <div style={{
            marginBottom: 20,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 8,
              background: prints[expanded].logoBg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              overflow: 'hidden',
            }}>
              <img
                src={prints[expanded].logo}
                alt=""
                style={{ width: '80%', height: '80%', objectFit: 'contain' }}
              />
            </div>
            <span style={{
              fontSize: 18, fontWeight: 700, color: 'var(--text)',
              fontFamily: "'Syne', sans-serif",
            }}>
              {prints[expanded].brand}
            </span>
            <span style={{
              fontSize: 10, fontWeight: 700, letterSpacing: '0.1em',
              textTransform: 'uppercase', color: prints[expanded].accent,
              background: `${prints[expanded].accent}15`,
              border: `1px solid ${prints[expanded].accent}30`,
              padding: '4px 12px', borderRadius: 100,
              fontFamily: "'JetBrains Mono', monospace",
            }}>
              {prints[expanded].tag}
            </span>
          </div>

          {/* Full screenshot */}
          <img
            src={prints[expanded].src}
            alt={prints[expanded].label}
            style={{
              maxHeight: '75vh', maxWidth: '90vw',
              objectFit: 'contain', borderRadius: 12,
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 20px 80px rgba(0,0,0,0.6)',
            }}
            onClick={e => e.stopPropagation()}
          />

          <p style={{
            marginTop: 20, fontSize: 14,
            color: 'var(--muted)', textAlign: 'center',
          }}>
            {prints[expanded].label}
          </p>
        </div>
      )}

      <style>{`
        @keyframes lightboxIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .proof-card {
          transition: border-color 0.3s, transform 0.3s;
        }
        .proof-card:hover {
          border-color: rgba(255,255,255,0.15) !important;
          transform: translateY(-3px);
        }
        .proof-card:hover .proof-overlay {
          opacity: 1 !important;
        }
      `}</style>
    </section>
  )
}
