const showcases = [
  {
    headline: '79% DE REDUÇÃO NO CPL EM 30 DIAS.',
    badge: 'Cliente há 8 meses',
    client: 'KS Metais',
    tag: 'B2B · Industrial',
    image: '/assets/img/image-8-1.png',
    summary: 'Valmor chegou pagando $10 por lead no WhatsApp — um custo inviável para escalar. Em 30 dias, nossa equipe reduziu o CPL para $2,24 com criativos educativos e segmentação refinada.',
    highlights: [
      '381 leads qualificados em 30 dias',
      'CPL reduzido de $10 para $2,24',
      '$852 de verba investida no período',
      'Melhor CPL alcançado: $1,50',
    ],
    metrics: [
      { label: 'CPL Antes', value: '$10.00', change: null },
      { label: 'CPL Depois', value: '$2.24', change: '↓79%' },
      { label: 'Leads / mês', value: '381', change: null },
      { label: 'Investido', value: '$852', change: null },
    ],
    accent: '#22c55e',
    layout: 'image-left',
  },
  {
    headline: 'ROAS 19x COM R$686K EM CONVERSÕES.',
    badge: 'Cliente há 2 anos',
    client: 'Bloom → Loum',
    tag: 'Moda Feminina · Rebranding',
    image: '/assets/img/bloom_2002_image-4-1.jpeg',
    summary: 'Marca de moda feminina que passou por rebranding completo. Mantivemos ROAS 19x durante a transição, com R$686K em conversões registradas diretamente no Meta Ads Manager.',
    highlights: [
      'ROAS 19x consistente',
      'R$686K em conversões diretas',
      'Rebranding sem perda de performance',
      'Escala em Brasil e Portugal',
    ],
    metrics: [
      { label: 'ROAS', value: '19x', change: null },
      { label: 'Conversões', value: 'R$686K', change: null },
      { label: 'Mercados', value: 'BR + PT', change: null },
      { label: 'Período', value: '2 anos', change: null },
    ],
    accent: '#8b5cf6',
    layout: 'image-right',
  },
  {
    headline: 'ROAS 6x + COLLAB COM SAINT LAURENT.',
    badge: 'Cliente há 1 ano',
    client: 'Casa Tropical',
    tag: 'Moda Premium · BR / PT',
    image: '/assets/img/ct/meta_manager.png',
    summary: 'Marca de moda premium que cresceu de 7K para 32K seguidores com tráfego pago estratégico. ROAS 6x com conversão direta e posicionamento de marca que atraiu collab com Saint Laurent.',
    highlights: [
      'ROAS 6x com conversão direta',
      '7K para 32K seguidores',
      'Collab com Saint Laurent',
      'Expansão Brasil e Portugal',
    ],
    metrics: [
      { label: 'ROAS', value: '6x', change: null },
      { label: 'Seguidores', value: '32K', change: '↑357%' },
      { label: 'CPA', value: 'R$0,71', change: null },
      { label: 'Mercados', value: 'BR + PT', change: null },
    ],
    accent: '#ec4899',
    layout: 'image-left',
  },
]

export default function ResultsShowcase() {
  return (
    <section style={{
      padding: '100px 32px',
      borderTop: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <p style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 16 }}>
            Resultados reais
          </p>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800,
            letterSpacing: '-0.03em',
          }}>
            Números que{' '}
            <span style={{ color: 'var(--accent)' }}>falam por si.</span>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
          {showcases.map((s, idx) => (
            <div
              key={idx}
              className="showcase-card"
              style={{
                display: 'grid',
                gridTemplateColumns: s.layout === 'image-left' ? '0.45fr 1fr' : '1fr 0.45fr',
                borderRadius: 20,
                overflow: 'hidden',
                border: `1px solid ${s.accent}22`,
                background: 'var(--card)',
                minHeight: 420,
              }}
            >
              {(s.layout === 'image-left') && <ImageSide s={s} />}

              {/* Text side */}
              <div style={{
                padding: '48px 44px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}>
                <h3 style={{
                  fontSize: 'clamp(24px, 3vw, 34px)',
                  fontWeight: 900,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.15,
                  marginBottom: 16,
                  color: 'var(--text)',
                }}>
                  {s.headline}
                </h3>

                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  background: `${s.accent}15`,
                  border: `1px solid ${s.accent}30`,
                  borderRadius: 100,
                  padding: '5px 14px',
                  marginBottom: 20,
                  width: 'fit-content',
                }}>
                  <span style={{
                    fontSize: 10, fontWeight: 700,
                    letterSpacing: '0.08em', textTransform: 'uppercase',
                    color: s.accent,
                  }}>
                    {s.badge}
                  </span>
                </div>

                <p style={{
                  fontSize: 14, color: 'var(--muted)',
                  lineHeight: 1.7, marginBottom: 28,
                }}>
                  {s.summary}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {s.highlights.map(h => (
                    <div key={h} style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      fontSize: 13, color: 'var(--text)',
                    }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={s.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                      <span><strong>{h.split(' ')[0]}</strong> {h.split(' ').slice(1).join(' ')}</span>
                    </div>
                  ))}
                </div>
              </div>

              {(s.layout === 'image-right') && <ImageSide s={s} />}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          .showcase-card {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}

function ImageSide({ s }) {
  return (
    <div style={{
      position: 'relative',
      background: `linear-gradient(135deg, ${s.accent}12 0%, var(--bg) 100%)`,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 32,
      gap: 16,
    }}>
      {/* Screenshot */}
      <div style={{
        width: '100%',
        borderRadius: 12,
        overflow: 'hidden',
        border: '1px solid var(--border)',
        boxShadow: `0 8px 32px ${s.accent}15`,
      }}>
        <img
          src={s.image}
          alt={s.client}
          style={{
            width: '100%',
            display: 'block',
            objectFit: 'cover',
          }}
          onError={e => { e.target.style.display = 'none' }}
        />
      </div>

      {/* Mini metric cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 8,
        width: '100%',
      }}>
        {s.metrics.map((m, i) => (
          <div key={i} style={{
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: 10,
            padding: '14px 16px',
          }}>
            <div style={{
              fontSize: 10, color: 'var(--subtle)',
              letterSpacing: '0.08em', textTransform: 'uppercase',
              marginBottom: 4,
            }}>
              {m.label}
            </div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <span style={{
                fontSize: 20, fontWeight: 900,
                letterSpacing: '-0.03em',
                color: i === 0 && m.change ? 'var(--muted)' : s.accent,
              }}>
                {m.value}
              </span>
              {m.change && (
                <span style={{
                  fontSize: 11, fontWeight: 700,
                  color: '#22c55e',
                  background: 'rgba(34,197,94,0.1)',
                  padding: '2px 6px',
                  borderRadius: 4,
                }}>
                  {m.change}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Client tag */}
      <div style={{
        fontSize: 10, letterSpacing: '0.1em',
        textTransform: 'uppercase', color: 'var(--subtle)',
        textAlign: 'center',
      }}>
        {s.client} · {s.tag}
      </div>
    </div>
  )
}
