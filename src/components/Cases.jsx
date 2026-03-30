import { useState } from 'react'
import { casesDetail } from '../data/casesDetail'
import CaseModal from './CaseModal'

const cases = [
  {
    num: '01',
    client: 'KS Metais',
    tag: 'B2B · Industrial',
    headline: 'De $10 por lead para $1,50.',
    result: '↓79% CPL',
    id: 'ks',
    tags: ['Meta Ads', 'Lead Gen', 'B2B'],
    color: '#22c55e',
    image: '/assets/img/image-8-1.png',
  },
  {
    num: '02',
    client: 'Pick My Brain',
    tag: 'AI SaaS · Silicon Valley',
    headline: '0 para 500 assinaturas pagas em 3 mercados internacionais.',
    result: '0 → 500',
    id: 'pmb',
    tags: ['Meta Ads', 'SaaS', 'International'],
    color: '#2563eb',
    image: '/assets/img/image-10-1.png',
  },
  {
    num: '03',
    client: 'MOSSY',
    tag: 'E-commerce · Moda',
    headline: 'De R$30K para R$180K/mês com ROAS consistente.',
    result: 'ROAS 10x',
    id: 'mossy',
    tags: ['Meta Ads', 'E-commerce', 'Escala'],
    color: '#10b981',
    image: '/assets/img/image-15-1.png',
  },
  {
    num: '04',
    client: 'Traffic Raptors',
    tag: 'Nutraceuticals · EUA / CA / EU / AU',
    headline: 'ROAS entre 3.4x e 5.3x em 4 mercados simultâneos.',
    result: 'ROAS 5.3x',
    id: 'tr',
    tags: ['Meta Ads', 'Nutra', 'Multi-Geo'],
    color: '#f59e0b',
    image: '/assets/img/image-19-1.png',
  },
  {
    num: '05',
    client: 'Rotoplast',
    tag: 'B2B · Industrial',
    headline: 'CPL de $1,34 com leads qualificados para resfriamento industrial.',
    result: 'CPL $1,34',
    id: 'rp',
    tags: ['Meta Ads', 'Lead Gen', 'B2B'],
    color: '#6366f1',
    image: '/assets/img/image-21-1.png',
  },
  {
    num: '06',
    client: 'Casa Tropical',
    tag: 'Moda Premium · BR / PT',
    headline: 'De 7K para 32K seguidores + ROAS 6x · Collab Saint Laurent.',
    result: 'ROAS 6x',
    id: 'ct',
    tags: ['Meta Ads', 'Moda', 'Growth'],
    color: '#ec4899',
    image: '/assets/img/ct/store1.jpg',
  },
  {
    num: '07',
    client: 'Bloom → Loum',
    tag: 'Moda Feminina · Rebranding',
    headline: 'ROAS 19x · R$686K em conversões registradas no Meta Ads.',
    result: 'ROAS 19x',
    id: 'bloom',
    tags: ['Meta Ads', 'E-commerce', 'Rebranding'],
    color: '#8b5cf6',
    image: '/assets/img/bloom_2002_image-4-1.jpeg',
  },
  {
    num: '08',
    client: 'Negãozin',
    tag: 'Creator · TikTok · BR / PT',
    headline: 'De 9K para 136K seguidores · 19,8M views · 868K no TikTok.',
    result: '19,8M views',
    id: 'neg',
    tags: ['TikTok', 'Growth', 'Creator'],
    color: '#06b6d4',
    image: '/assets/img/negaozin.jpg',
  },
  {
    num: '09',
    client: 'OrthoDerme',
    tag: 'Fisioterapia · Estética · RS',
    headline: '+150 leads/mês · +30K faturamento mensal · +27% crescimento anual.',
    result: '+150 leads',
    id: 'orthoderme',
    tags: ['Social Media', 'Meta Ads', 'Saúde'],
    color: '#22c55e',
    image: '/assets/img/cases/orthoderme-p1.png',
  },
  {
    num: '10',
    client: 'Une World Viagens',
    tag: 'Turismo · Brasil',
    headline: '+USD 250K na Black November · ROAS 22 em evento sold out.',
    result: '+USD250K',
    id: 'uneworld',
    tags: ['Social Media', 'Meta Ads', 'Turismo'],
    color: '#2563eb',
    image: '/assets/img/cases/uneworld-p1.png',
  },
  {
    num: '11',
    client: 'Seria Bello & Vigano',
    tag: 'Advocacia · Brasil',
    headline: 'Posicionamento de autoridade digital para escritório de advocacia.',
    result: 'Autoridade',
    id: 'seriabello',
    tags: ['Social Media', 'Branding', 'Advocacia'],
    color: '#8b5cf6',
    image: '/assets/img/cases/seriabello-p2.png',
  },
  {
    num: '12',
    client: 'Marcos Portal',
    tag: 'Nutrição · Saúde',
    headline: 'Posicionamento premium nas redes com conteúdo estratégico.',
    result: 'Premium',
    id: 'nutrifit',
    tags: ['Social Media', 'Branding', 'Saúde'],
    color: '#10b981',
    image: '/assets/img/cases/nutrifit-p2.png',
  },
  {
    num: '13',
    client: 'Souprev',
    tag: 'Prevenção de Incêndio',
    headline: '+49K faturamento com apenas 1 lead de R$81 · TOP 1 anunciante por 6 meses.',
    result: '+49K',
    id: 'souprev',
    tags: ['Meta Ads', 'Lead Gen', 'B2B'],
    color: '#f59e0b',
    image: '/assets/img/logos/souprev.png',
  },
  {
    num: '14',
    client: 'Cris Rabaioli',
    tag: 'Evento · Gastronomia',
    headline: 'ROAS 22 · +44.8K gerados com apenas 2K em Ads · Evento sold out.',
    result: 'ROAS 22',
    id: 'crisrabaioli',
    tags: ['Meta Ads', 'Eventos', 'Gastronomia'],
    color: '#ec4899',
    image: '/assets/img/logos/cris-rabaioli.png',
  },
]

export default function Cases() {
  const [activeCase, setActiveCase] = useState(null)

  const openCase = (id) => {
    const detail = casesDetail.find(c => c.id === id)
    if (detail) setActiveCase(detail)
  }

  return (
    <>
      <section id="cases" style={{ padding: '100px 32px', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>

          <div style={{ marginBottom: 64 }}>
            <p style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 16 }}>
              Cases
            </p>
            <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.03em' }}>
              Do anúncio ao checkout.
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {cases.map((c) => (
              <div
                key={c.num}
                onClick={() => openCase(c.id)}
                className="case-card"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1.3fr',
                  background: 'var(--card)',
                  borderRadius: 16,
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                  cursor: 'pointer',
                  transition: 'border-color 0.3s, transform 0.3s',
                  minHeight: 280,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                {/* Left — image with overlay */}
                <div style={{
                  position: 'relative',
                  overflow: 'hidden',
                  borderRight: '1px solid var(--border)',
                }}>
                  <img
                    src={c.image}
                    alt={c.client}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                    onError={e => { e.target.style.display = 'none' }}
                  />
                  {/* Dark overlay + gradient */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: `linear-gradient(135deg, ${c.color}44 0%, rgba(0,0,0,0.6) 100%)`,
                  }} />
                  {/* Result badge centered */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2,
                  }}>
                    <div style={{
                      fontSize: 'clamp(32px, 4vw, 48px)',
                      fontWeight: 900,
                      letterSpacing: '-0.04em',
                      color: '#fff',
                      lineHeight: 1,
                      marginBottom: 6,
                      textShadow: '0 2px 20px rgba(0,0,0,0.5)',
                      textAlign: 'center',
                    }}>
                      {c.result}
                    </div>
                    <div style={{
                      fontSize: 11,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.7)',
                      textAlign: 'center',
                    }}>
                      {c.tag}
                    </div>
                  </div>
                </div>

                {/* Right — text content */}
                <div style={{
                  padding: '36px 40px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: 16,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{
                      fontSize: 11, fontWeight: 700, color: 'var(--subtle)',
                      letterSpacing: '0.05em',
                    }}>
                      {c.num}
                    </span>
                    <span style={{
                      width: 20, height: 1, background: 'var(--border)', display: 'inline-block',
                    }} />
                  </div>

                  <h3 style={{
                    fontSize: 'clamp(22px, 2.5vw, 30px)',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    color: 'var(--text)',
                    lineHeight: 1.2,
                  }}>
                    {c.client}
                  </h3>

                  <p style={{
                    fontSize: 14,
                    color: 'var(--muted)',
                    lineHeight: 1.6,
                  }}>
                    {c.headline}
                  </p>

                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
                    {c.tags.map(tag => (
                      <span key={tag} style={{
                        fontSize: 11,
                        fontWeight: 600,
                        letterSpacing: '0.04em',
                        color: 'var(--muted)',
                        border: '1px solid var(--border)',
                        padding: '5px 12px',
                        borderRadius: 100,
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    marginTop: 8,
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

      <style>{`
        @media (max-width: 700px) {
          .case-card {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
          }
          .case-card > div:first-child {
            min-height: 220px;
            border-right: none !important;
            border-bottom: 1px solid var(--border);
          }
          .case-card > div:last-child {
            padding: 20px !important;
          }
        }
        #cases {
          padding: clamp(60px, 8vw, 100px) clamp(16px, 4vw, 32px) !important;
        }
      `}</style>

      {activeCase && (
        <CaseModal caseData={activeCase} onClose={() => setActiveCase(null)} />
      )}
    </>
  )
}
