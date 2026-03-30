import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { casesDetail } from '../data/casesDetail'
import CaseModal from '../components/CaseModal'

/* ── Performance Cases ── */
const perfCases = [
  {
    num: '01', client: 'KS Metais', tag: 'B2B · Industrial',
    headline: 'De $10 por lead para $1,50.',
    result: '↓79% CPL', id: 'ks',
    tags: ['Meta Ads', 'Lead Gen', 'B2B'],
    color: '#22c55e', image: '/assets/img/image-8-1.png',
  },
  {
    num: '02', client: 'Pick My Brain', tag: 'AI SaaS · Silicon Valley',
    headline: '0 para 500 assinaturas pagas em 3 mercados internacionais.',
    result: '0 → 500', id: 'pmb',
    tags: ['Meta Ads', 'SaaS', 'International'],
    color: '#2563eb', image: '/assets/img/image-10-1.png',
  },
  {
    num: '03', client: 'MOSSY', tag: 'E-commerce · Moda',
    headline: 'De R$30K para R$180K/mês com ROAS consistente.',
    result: 'ROAS 10x', id: 'mossy',
    tags: ['Meta Ads', 'E-commerce', 'Escala'],
    color: '#10b981', image: '/assets/img/image-15-1.png',
  },
  {
    num: '04', client: 'Traffic Raptors', tag: 'Nutraceuticals · EUA / CA / EU / AU',
    headline: 'ROAS entre 3.4x e 5.3x em 4 mercados simultâneos.',
    result: 'ROAS 5.3x', id: 'tr',
    tags: ['Meta Ads', 'Nutra', 'Multi-Geo'],
    color: '#f59e0b', image: '/assets/img/image-19-1.png',
  },
  {
    num: '05', client: 'Rotoplast', tag: 'B2B · Industrial',
    headline: 'CPL de $1,34 com leads qualificados para resfriamento industrial.',
    result: 'CPL $1,34', id: 'rp',
    tags: ['Meta Ads', 'Lead Gen', 'B2B'],
    color: '#6366f1', image: '/assets/img/image-21-1.png',
  },
  {
    num: '06', client: 'Casa Tropical', tag: 'Moda Premium · BR / PT',
    headline: 'De 7K para 32K seguidores + ROAS 6x · Collab Saint Laurent.',
    result: 'ROAS 6x', id: 'ct',
    tags: ['Meta Ads', 'Moda', 'Growth'],
    color: '#ec4899', image: '/assets/img/ct/store1.jpg',
  },
  {
    num: '07', client: 'Bloom → Loum', tag: 'Moda Feminina · Rebranding',
    headline: 'ROAS 19x · R$686K em conversões registradas no Meta Ads.',
    result: 'ROAS 19x', id: 'bloom',
    tags: ['Meta Ads', 'E-commerce', 'Rebranding'],
    color: '#8b5cf6', image: '/assets/img/bloom_2002_image-4-1.jpeg',
  },
  {
    num: '08', client: 'Negãozin', tag: 'Creator · TikTok · BR / PT',
    headline: 'De 9K para 136K seguidores · 19,8M views · 868K no TikTok.',
    result: '19,8M views', id: 'neg',
    tags: ['TikTok', 'Growth', 'Creator'],
    color: '#06b6d4', image: '/assets/img/negaozin.jpg',
  },
  {
    num: '09', client: 'Souprev', tag: 'Prevenção de Incêndio',
    headline: '+49K faturamento com apenas 1 lead de R$81 · TOP 1 anunciante por 6 meses.',
    result: '+49K', id: 'souprev',
    tags: ['Meta Ads', 'Lead Gen', 'B2B'],
    color: '#f59e0b', image: '/assets/img/logos/souprev.png',
  },
  {
    num: '10', client: 'Cris Rabaioli', tag: 'Evento · Gastronomia',
    headline: 'ROAS 22 · +44.8K gerados com apenas 2K em Ads · Evento sold out.',
    result: 'ROAS 22', id: 'crisrabaioli',
    tags: ['Meta Ads', 'Eventos', 'Gastronomia'],
    color: '#ec4899', image: '/assets/img/logos/cris-rabaioli.png',
  },
]

/* ── Social Media Cases ── */
const socialCases = [
  {
    id: 'orthoderme', brand: 'OrthoDerme', tag: 'Fisioterapia & Estética',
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
      '/assets/img/cases/orthoderme-p1.png', '/assets/img/cases/orthoderme-p2.png',
      '/assets/img/cases/orthoderme-p3.png', '/assets/img/cases/orthoderme-p4.png',
      '/assets/img/cases/orthoderme-p5.png', '/assets/img/cases/orthoderme-p6.png',
      '/assets/img/cases/orthoderme-p7.png', '/assets/img/cases/orthoderme-p8.png',
      '/assets/img/cases/orthoderme-p9.png',
    ],
    color: '#22c55e',
    headline: '+150 leads/mês · +30K faturamento mensal · +27% crescimento anual.',
    tags: ['Social Media', 'Meta Ads', 'Saúde'],
  },
  {
    id: 'uneworld', brand: 'Une World Viagens', tag: 'Turismo & Viagens',
    location: 'Brasil',
    description: 'Agência de viagens referência no mercado.',
    stats: [
      { value: '+USD250K', label: 'Black November' },
      { value: '+30%', label: 'Vendas Black' },
      { value: '+75K', label: 'Views mensais' },
    ],
    before: null,
    after: [
      '/assets/img/cases/uneworld-p1.png', '/assets/img/cases/uneworld-p2.png',
      '/assets/img/cases/uneworld-p3.png', '/assets/img/cases/uneworld-p4.png',
      '/assets/img/cases/uneworld-p5.png', '/assets/img/cases/uneworld-p6.png',
      '/assets/img/cases/uneworld-p7.png', '/assets/img/cases/uneworld-p8.png',
      '/assets/img/cases/uneworld-p9.png',
    ],
    color: '#2563eb',
    headline: '+USD 250K na Black November · ROAS 22 em evento sold out.',
    tags: ['Social Media', 'Meta Ads', 'Turismo'],
  },
  {
    id: 'seriabello', brand: 'Seria Bello & Vigano', tag: 'Advocacia',
    location: 'Brasil',
    description: 'Escritório de advocacia com foco em autoridade digital.',
    stats: [],
    before: null,
    after: [
      '/assets/img/cases/seriabello-p1.png', '/assets/img/cases/seriabello-p2.png',
      '/assets/img/cases/seriabello-p3.png', '/assets/img/cases/seriabello-p4.png',
      '/assets/img/cases/seriabello-p5.png', '/assets/img/cases/seriabello-p6.png',
      '/assets/img/cases/seriabello-p7.png', '/assets/img/cases/seriabello-p8.png',
      '/assets/img/cases/seriabello-p9.png',
    ],
    color: '#8b5cf6',
    headline: 'Posicionamento de autoridade digital para escritório de advocacia.',
    tags: ['Social Media', 'Branding', 'Advocacia'],
  },
  {
    id: 'nutrifit', brand: 'Marcos Portal', tag: 'Nutrição & Saúde',
    location: 'Brasil',
    description: 'Nutricionista com posicionamento premium nas redes.',
    stats: [],
    before: null,
    after: [
      '/assets/img/cases/nutrifit-p1.png', '/assets/img/cases/nutrifit-p2.png',
      '/assets/img/cases/nutrifit-p3.png', '/assets/img/cases/nutrifit-p4.png',
      '/assets/img/cases/nutrifit-p5.png', '/assets/img/cases/nutrifit-p6.png',
      '/assets/img/cases/nutrifit-p7.png', '/assets/img/cases/nutrifit-p8.png',
      '/assets/img/cases/nutrifit-p9.png',
    ],
    color: '#10b981',
    headline: 'Posicionamento premium nas redes com conteúdo estratégico.',
    tags: ['Social Media', 'Branding', 'Saúde'],
  },
]

/* ── Feed Grid helper ── */
function FeedGrid({ images, onImageClick }) {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 3, borderRadius: 12, overflow: 'hidden',
    }}>
      {images.map((src, i) => (
        <div key={i} style={{ aspectRatio: '1', overflow: 'hidden', cursor: 'pointer', position: 'relative' }}
          onClick={() => onImageClick(src)}>
          <img src={src} alt="" style={{
            width: '100%', height: '100%', objectFit: 'cover', display: 'block',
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

/* ══════════════════════════════════════════ */
export default function CasesPage() {
  const [activeCase, setActiveCase] = useState(null)
  const [filter, setFilter] = useState('all') // 'all' | 'performance' | 'social'
  const [expanded, setExpanded] = useState(null)
  const [activeSocial, setActiveSocial] = useState(0)

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const openCase = (id) => {
    const detail = casesDetail.find(c => c.id === id)
    if (detail) setActiveCase(detail)
  }

  const currentSocial = socialCases[activeSocial]

  return (
    <>
      <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
        {/* ── Sticky top bar ── */}
        <header style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          background: 'rgba(10,10,10,0.92)',
          backdropFilter: 'blur(16px) saturate(1.5)',
          borderBottom: '1px solid var(--border)',
        }}>
          <div style={{
            maxWidth: 1200, margin: '0 auto', padding: '0 32px',
            height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontWeight: 800, fontSize: 15, letterSpacing: '0.02em', color: 'var(--text)', fontFamily: "'Syne', sans-serif" }}>
                RUCKERT
              </span>
              <span style={{ fontWeight: 400, fontSize: 11, letterSpacing: '0.18em', color: 'var(--muted)', textTransform: 'uppercase' }}>
                D2C Performance
              </span>
            </Link>
            <Link to="/" style={{
              color: 'var(--muted)', fontSize: 13, fontWeight: 500,
              textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6,
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Voltar
            </Link>
          </div>
        </header>

        {/* ── Hero ── */}
        <div style={{ paddingTop: 120, paddingBottom: 40, padding: '120px 32px 40px' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <p style={{
              fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'var(--accent)', marginBottom: 16, fontWeight: 600,
            }}>
              Cases
            </p>
            <h1 style={{
              fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 800,
              letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 20,
            }}>
              Do anuncio ao{' '}
              <span style={{ color: 'var(--accent)', fontStyle: 'italic' }}>checkout.</span>
            </h1>
            <p style={{
              fontSize: 'clamp(15px, 1.8vw, 18px)', color: 'var(--muted)',
              lineHeight: 1.7, maxWidth: 560,
            }}>
              Conheca as marcas que ajudamos a escalar com Meta Ads, social media e estrategia de performance.
            </p>

            {/* ── Filter tabs ── */}
            <div style={{ display: 'flex', gap: 8, marginTop: 40, flexWrap: 'wrap' }}>
              {[
                { key: 'all', label: 'Todos' },
                { key: 'performance', label: 'Performance' },
                { key: 'social', label: 'Social Media' },
              ].map(f => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  style={{
                    padding: '10px 22px', borderRadius: 100,
                    border: `1px solid ${filter === f.key ? 'var(--accent)' + '55' : 'var(--border)'}`,
                    background: filter === f.key ? 'rgba(34,197,94,0.1)' : 'transparent',
                    color: filter === f.key ? '#fff' : 'var(--muted)',
                    fontSize: 13, fontWeight: 700, cursor: 'pointer',
                    transition: 'all 0.3s ease', letterSpacing: '0.01em',
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Performance Cases ── */}
        {(filter === 'all' || filter === 'performance') && (
          <section style={{ padding: '0 32px 80px' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
              {filter === 'all' && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  marginBottom: 40, paddingBottom: 16,
                  borderBottom: '1px solid var(--border)',
                }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)',
                  }} />
                  <h2 style={{
                    fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em',
                    color: 'var(--text)',
                  }}>
                    Performance & Meta Ads
                  </h2>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {perfCases.map((c) => (
                  <div
                    key={c.num}
                    onClick={() => openCase(c.id)}
                    className="case-card"
                    style={{
                      display: 'grid', gridTemplateColumns: '1fr 1.3fr',
                      background: 'var(--card)', borderRadius: 16, overflow: 'hidden',
                      border: '1px solid var(--border)', cursor: 'pointer',
                      transition: 'border-color 0.3s, transform 0.3s',
                      minHeight: 260,
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = `${c.color}44`
                      e.currentTarget.style.transform = 'translateY(-2px)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'var(--border)'
                      e.currentTarget.style.transform = 'translateY(0)'
                    }}
                  >
                    {/* Left — image */}
                    <div style={{ position: 'relative', overflow: 'hidden', borderRight: '1px solid var(--border)' }}>
                      <img src={c.image} alt={c.client}
                        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={e => { e.target.style.display = 'none' }}
                      />
                      <div style={{
                        position: 'absolute', inset: 0,
                        background: `linear-gradient(135deg, ${c.color}44 0%, rgba(0,0,0,0.6) 100%)`,
                      }} />
                      <div style={{
                        position: 'absolute', inset: 0,
                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                        zIndex: 2,
                      }}>
                        <div style={{
                          fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 900, letterSpacing: '-0.04em',
                          color: '#fff', lineHeight: 1, marginBottom: 6,
                          textShadow: '0 2px 20px rgba(0,0,0,0.5)', textAlign: 'center',
                        }}>{c.result}</div>
                        <div style={{
                          fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
                          color: 'rgba(255,255,255,0.7)', textAlign: 'center',
                        }}>{c.tag}</div>
                      </div>
                    </div>

                    {/* Right — text */}
                    <div style={{
                      padding: '32px 36px', display: 'flex', flexDirection: 'column',
                      justifyContent: 'center', gap: 14,
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--subtle)', letterSpacing: '0.05em' }}>{c.num}</span>
                        <span style={{ width: 20, height: 1, background: 'var(--border)', display: 'inline-block' }} />
                      </div>
                      <h3 style={{
                        fontSize: 'clamp(20px, 2.2vw, 28px)', fontWeight: 800,
                        letterSpacing: '-0.02em', color: 'var(--text)', lineHeight: 1.2,
                      }}>{c.client}</h3>
                      <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.6 }}>{c.headline}</p>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 2 }}>
                        {c.tags.map(tag => (
                          <span key={tag} style={{
                            fontSize: 11, fontWeight: 600, letterSpacing: '0.04em', color: 'var(--muted)',
                            border: '1px solid var(--border)', padding: '5px 12px', borderRadius: 100,
                          }}>{tag}</span>
                        ))}
                      </div>
                      <div style={{
                        display: 'flex', alignItems: 'center', gap: 8, marginTop: 6,
                        fontSize: 13, fontWeight: 600, color: c.color,
                      }}>
                        Ver case completo
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Social Media Cases ── */}
        {(filter === 'all' || filter === 'social') && (
          <section style={{ padding: '0 32px 100px' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
              {filter === 'all' && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  marginBottom: 40, paddingBottom: 16,
                  borderBottom: '1px solid var(--border)',
                }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%', background: '#8b5cf6',
                  }} />
                  <h2 style={{
                    fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em',
                    color: 'var(--text)',
                  }}>
                    Social Media
                  </h2>
                </div>
              )}

              {/* Brand tabs */}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 40 }}>
                {socialCases.map((c, i) => (
                  <button key={c.id} onClick={() => setActiveSocial(i)}
                    style={{
                      padding: '10px 20px', borderRadius: 100,
                      border: `1px solid ${i === activeSocial ? c.color + '55' : 'var(--border)'}`,
                      background: i === activeSocial ? c.color + '15' : 'transparent',
                      color: i === activeSocial ? '#fff' : 'var(--muted)',
                      fontSize: 13, fontWeight: 700, cursor: 'pointer',
                      transition: 'all 0.3s ease', letterSpacing: '0.01em',
                    }}
                  >{c.brand}</button>
                ))}
              </div>

              {/* Active social case */}
              <div key={currentSocial.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: currentSocial.before ? '1fr 1fr' : '1fr',
                  gap: 32, animation: 'casesFadeIn 0.4s ease',
                }}
                className="sm-case-grid"
              >
                {/* Before */}
                {currentSocial.before && (
                  <div>
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      marginBottom: 16, padding: '6px 14px', borderRadius: 100,
                      background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)',
                    }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#ef4444' }} />
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#ef4444', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Antes</span>
                    </div>
                    <div style={{
                      borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)',
                      cursor: 'pointer', transition: 'border-color 0.3s',
                    }}
                      onClick={() => setExpanded(currentSocial.before)}
                      onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(239,68,68,0.3)'}
                      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                    >
                      <img src={currentSocial.before} alt={`${currentSocial.brand} - Antes`}
                        style={{ width: '100%', display: 'block' }} />
                    </div>
                  </div>
                )}

                {/* After feed */}
                <div>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    marginBottom: 16, padding: '6px 14px', borderRadius: 100,
                    background: `${currentSocial.color}15`, border: `1px solid ${currentSocial.color}33`,
                  }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: currentSocial.color }} />
                    <span style={{
                      fontSize: 11, fontWeight: 700, color: currentSocial.color,
                      letterSpacing: '0.08em', textTransform: 'uppercase',
                    }}>{currentSocial.before ? 'Depois' : 'Feed atual'}</span>
                  </div>

                  <div style={{
                    borderRadius: 16, overflow: 'hidden',
                    border: '1px solid var(--border)', background: 'var(--card)',
                  }}>
                    {/* Profile header */}
                    <div style={{
                      padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14,
                      borderBottom: '1px solid var(--border)',
                    }}>
                      <div style={{
                        width: 40, height: 40, borderRadius: '50%',
                        background: `linear-gradient(135deg, ${currentSocial.color}, ${currentSocial.color}88)`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 16, fontWeight: 800, color: '#fff',
                      }}>{currentSocial.brand[0]}</div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>{currentSocial.brand}</div>
                        <div style={{ fontSize: 11, color: 'var(--muted)' }}>{currentSocial.tag} · {currentSocial.location}</div>
                      </div>
                    </div>
                    <FeedGrid images={currentSocial.after} onImageClick={setExpanded} />
                  </div>
                </div>
              </div>

              {/* Stats bar */}
              {currentSocial.stats.length > 0 && (
                <div style={{
                  display: 'flex', gap: 0, marginTop: 32, borderRadius: 14,
                  overflow: 'hidden', border: '1px solid var(--border)',
                }}>
                  {currentSocial.stats.map((s, i) => (
                    <div key={i} style={{
                      flex: 1, padding: '24px 20px', textAlign: 'center',
                      borderRight: i < currentSocial.stats.length - 1 ? '1px solid var(--border)' : 'none',
                      background: 'var(--card)',
                    }}>
                      <div style={{
                        fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 900,
                        color: currentSocial.color, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 6,
                      }}>{s.value}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.02em' }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Quote */}
              <div style={{
                marginTop: 32, padding: '24px 28px', borderRadius: 14,
                background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)',
                textAlign: 'center',
              }}>
                <p style={{
                  fontSize: 15, color: 'var(--muted)', lineHeight: 1.6,
                  fontStyle: 'italic', maxWidth: 600, margin: '0 auto',
                }}>
                  {currentSocial.description}
                  <br />
                  <span style={{ color: 'var(--text)', fontWeight: 600, fontStyle: 'normal', fontSize: 13 }}>
                    Esse e o efeito de acoes estrategicas.
                  </span>
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ── Bottom CTA ── */}
        <section style={{
          padding: '60px 32px 80px',
          borderTop: '1px solid var(--border)',
          textAlign: 'center',
        }}>
          <p style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 12 }}>
            Quer resultados assim?
          </p>
          <p style={{ fontSize: 15, color: 'var(--muted)', marginBottom: 32, maxWidth: 440, margin: '0 auto 32px' }}>
            Fale com a equipe e descubra como podemos escalar o seu negocio.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/#contato" style={{
              background: 'var(--accent)', color: '#000', padding: '14px 32px',
              borderRadius: 8, fontSize: 14, fontWeight: 700, textDecoration: 'none',
              boxShadow: '0 0 20px rgba(34,197,94,0.2)',
              transition: 'all 0.3s',
            }}>
              Falar com a equipe
            </Link>
            <Link to="/" style={{
              border: '1px solid var(--border)', color: 'var(--muted)',
              padding: '14px 32px', borderRadius: 8, fontSize: 14, fontWeight: 500,
              textDecoration: 'none', transition: 'all 0.3s',
            }}>
              Voltar ao inicio
            </Link>
          </div>
        </section>
      </div>

      {/* Lightbox */}
      {expanded && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 10000,
            background: 'rgba(5,5,8,0.92)', backdropFilter: 'blur(20px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 24, cursor: 'pointer', animation: 'casesFadeIn 0.25s ease',
          }}
          onClick={() => setExpanded(null)}
        >
          <button onClick={() => setExpanded(null)}
            style={{
              position: 'absolute', top: 24, right: 24,
              width: 44, height: 44, borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)',
              color: '#fff', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6L6 18" /><path d="M6 6l12 12" />
            </svg>
          </button>
          <img src={expanded} alt=""
            style={{
              maxHeight: '85vh', maxWidth: '90vw', objectFit: 'contain',
              borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 20px 80px rgba(0,0,0,0.6)',
            }}
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}

      {/* Case detail modal */}
      {activeCase && (
        <CaseModal caseData={activeCase} onClose={() => setActiveCase(null)} />
      )}

      <style>{`
        @keyframes casesFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 700px) {
          .case-card {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
          }
          .case-card > div:first-child {
            min-height: 200px;
            border-right: none !important;
            border-bottom: 1px solid var(--border);
          }
          .case-card > div:last-child {
            padding: 24px !important;
          }
          .sm-case-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  )
}
