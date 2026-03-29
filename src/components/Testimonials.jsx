const testimonials = [
  {
    photo: '/assets/img/image-8-2.jpg',
    quote: 'Arthur entendeu o nosso negócio, identificou onde estávamos perdendo dinheiro e entregou resultados reais em poucas semanas. O CPL caiu mais de 79% e a qualidade dos leads melhorou muito.',
    author: 'Valmor Arenhart',
    role: 'Fundador · KS Metais',
    metric: '↓79% CPL',
  },
  {
    photo: '/assets/img/ct/founder_white.png',
    quote: 'As campanhas trouxeram o crescimento que precisávamos — tanto em audiência quanto em vendas. O ROAS de 6x superou nossas expectativas.',
    author: 'Fundadora',
    role: 'Casa Tropical',
    metric: 'ROAS 6x',
  },
  {
    quote: 'De zero a 500 assinaturas pagas em poucos meses. O Arthur trouxe uma estratégia de funil que nos colocou no mapa em 3 mercados internacionais.',
    author: 'Founder',
    role: 'Pick My Brain · AI SaaS',
    metric: '0 → 500',
  },
]

export default function Testimonials() {
  return (
    <section style={{
      padding: '100px 32px',
      borderTop: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div style={{ marginBottom: 64 }}>
          <p style={{
            fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--muted)', marginBottom: 16,
          }}>
            Depoimentos
          </p>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800,
            letterSpacing: '-0.03em', maxWidth: 600,
          }}>
            Quem trabalhou, recomenda.
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 24,
        }}>
          {testimonials.map((t, i) => (
            <div
              key={i}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: '36px 32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--card2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--card)'}
            >
              <div>
                <div style={{
                  display: 'inline-block',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'var(--accent)',
                  fontSize: 12, fontWeight: 700,
                  padding: '4px 12px', borderRadius: 100,
                  marginBottom: 20,
                  fontFamily: "'JetBrains Mono', monospace",
                }}>
                  {t.metric}
                </div>

                <p style={{
                  fontSize: 15, color: 'var(--text)', lineHeight: 1.65,
                  fontStyle: 'italic', marginBottom: 28,
                }}>
                  "{t.quote}"
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                {t.photo ? (
                  <img
                    src={t.photo}
                    alt={t.author}
                    style={{
                      width: 44, height: 44, borderRadius: '50%',
                      objectFit: 'cover', flexShrink: 0,
                    }}
                    onError={e => { e.target.style.display = 'none' }}
                  />
                ) : (
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
                    background: 'rgba(255,255,255,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 18, fontWeight: 700, color: 'var(--accent)',
                  }}>
                    {t.author[0]}
                  </div>
                )}
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>
                    {t.author}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
