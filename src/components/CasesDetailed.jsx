const cases = [
  {
    brand: 'KS Metais',
    headline: 'De R$10 para R$2,24 de CPL em 30 dias',
    text: 'A KS Metais é uma indústria B2B que dependia de prospecção ativa. O custo por lead estava em R$10+ e a qualidade era inconsistente. Reestruturamos toda a conta Meta Ads com campanhas de formulário segmentadas por cargo e setor industrial.',
    result: 'Em 30 dias, reduzimos o CPL em 79% e geramos 381 leads qualificados. O time comercial passou a receber leads prontos para fechar, com previsibilidade mensal.',
    image: '/assets/img/ks_logo.png',
    imageBg: '#f5f5f5',
    metrics: [
      { label: 'Redução de CPL', value: '↓79%' },
      { label: 'Leads qualificados', value: '381' },
    ],
    color: '#22c55e',
  },
  {
    brand: 'Bloom → Loum',
    headline: 'R$686K em conversões e ROAS 19x com moda feminina',
    text: 'A Bloom (agora Loum) é um e-commerce de moda feminina premium. Precisavam escalar sem perder margem. Implementamos uma estratégia full-funnel com criativos segmentados por coleção e público.',
    result: 'Atingimos ROAS 19x no melhor mês, acumulando R$686K em conversões registradas. A marca conseguiu escalar o faturamento de forma sustentável mantendo margens saudáveis.',
    image: '/assets/img/bloom_2000_image-1-1.png',
    imageBg: '#593222',
    metrics: [
      { label: 'Retorno', value: 'ROAS 19x' },
      { label: 'Conversões', value: 'R$686K' },
    ],
    color: '#8b5cf6',
  },
  {
    brand: 'Pick My Brain',
    headline: 'De 0 a 500 assinaturas SaaS no Vale do Silício',
    text: 'Pick My Brain é uma startup SaaS do Vale do Silício conectando mentores a mentorados. O desafio era adquirir usuários em um mercado competitivo nos EUA com budget limitado.',
    result: 'Conquistamos 500 assinaturas pagas partindo do zero, com CPL de $1,34 — um dos menores do segmento SaaS nos EUA. A estratégia envolveu testes massivos de criativos e copy em inglês.',
    image: '/assets/img/image-10-1.png',
    imageBg: '#0f172a',
    metrics: [
      { label: 'Assinaturas', value: '0 → 500' },
      { label: 'CPL', value: '$1,34' },
    ],
    color: '#2563eb',
  },
  {
    brand: 'MOSSY',
    headline: 'E-commerce de R$30K para R$180K/mês',
    text: 'A MOSSY é um e-commerce de moda streetwear que faturava R$30K/mês e queria escalar. Reorganizamos a estrutura de campanhas, otimizamos o catálogo e implementamos retargeting dinâmico.',
    result: 'O faturamento saltou de R$30K para R$180K/mês com ROAS consistente de 10x. A marca ganhou previsibilidade e hoje opera com escala sustentável.',
    image: '/assets/img/image-15-1.png',
    imageBg: '#1a1a1a',
    metrics: [
      { label: 'Faturamento', value: '6x' },
      { label: 'ROAS', value: '10x' },
    ],
    color: '#10b981',
  },
  {
    brand: 'Negãozin',
    headline: '19,8M de views e 868K seguidores no TikTok',
    text: 'Negãozin é um creator que queria monetizar sua audiência e escalar presença digital. Criamos uma estratégia de conteúdo viral combinada com ads para amplificação.',
    result: 'Alcançamos 19,8M de views orgânicos, saindo de 9K para 136K no Instagram e 868K no TikTok. O creator hoje tem uma base engajada e monetizável.',
    image: '/assets/img/negaozin.jpg',
    imageBg: '#1a1a1a',
    round: true,
    metrics: [
      { label: 'Views', value: '19,8M' },
      { label: 'TikTok', value: '868K' },
    ],
    color: '#06b6d4',
  },
]

export default function CasesDetailed() {
  return (
    <section id="cases" style={{
      padding: '100px 32px',
      borderTop: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <p style={{
            fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--accent)', marginBottom: 16, fontWeight: 600,
          }}>
            Cases
          </p>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 700,
            letterSpacing: '-0.03em',
          }}>
            Conheça as marcas que{' '}
            <span style={{ fontWeight: 900, fontStyle: 'italic' }}>ajudamos a escalar.</span>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {cases.map((c, i) => (
            <div
              key={c.brand}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 20,
                padding: 'clamp(32px, 4vw, 48px)',
                display: 'grid',
                gridTemplateColumns: i % 2 === 0 ? '1.2fr 0.8fr' : '0.8fr 1.2fr',
                gap: 48,
                alignItems: 'center',
                transition: 'border-color 0.3s, transform 0.3s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${c.color}33`
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              {/* Text side */}
              <div style={{ order: i % 2 === 0 ? 1 : 2 }}>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: 10,
                  marginBottom: 20,
                }}>
                  <div style={{
                    width: 36, height: 36,
                    borderRadius: c.round ? '50%' : 8,
                    background: c.imageBg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    overflow: 'hidden',
                  }}>
                    <img src={c.image} alt={c.brand} style={{
                      width: c.round ? '100%' : '70%',
                      height: c.round ? '100%' : '70%',
                      objectFit: c.round ? 'cover' : 'contain',
                    }} />
                  </div>
                  <span style={{
                    fontSize: 13, fontWeight: 700,
                    color: c.color,
                    fontFamily: "'JetBrains Mono', monospace",
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}>
                    {c.brand}
                  </span>
                </div>

                <h3 style={{
                  fontSize: 'clamp(22px, 2.5vw, 28px)',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                  marginBottom: 20,
                  fontFamily: "'Syne', sans-serif",
                }}>
                  {c.headline}
                </h3>

                <p style={{
                  fontSize: 14, color: 'var(--muted)', lineHeight: 1.7,
                  marginBottom: 12,
                }}>
                  {c.text}
                </p>
                <p style={{
                  fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 1.7,
                  fontWeight: 500,
                }}>
                  {c.result}
                </p>
              </div>

              {/* Metrics side */}
              <div style={{ order: i % 2 === 0 ? 2 : 1 }}>
                <div style={{
                  display: 'flex', flexDirection: 'column', gap: 16,
                }}>
                  {c.metrics.map(m => (
                    <div key={m.label} style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid var(--border)',
                      borderRadius: 16,
                      padding: '28px 24px',
                    }}>
                      <div style={{
                        fontSize: 11, color: 'var(--muted)',
                        letterSpacing: '0.08em', textTransform: 'uppercase',
                        marginBottom: 8,
                        fontFamily: "'JetBrains Mono', monospace",
                      }}>
                        {m.label}
                      </div>
                      <div style={{
                        fontSize: 'clamp(36px, 4vw, 52px)',
                        fontWeight: 800,
                        letterSpacing: '-0.03em',
                        color: c.color,
                        fontFamily: "'JetBrains Mono', monospace",
                        lineHeight: 1,
                        textShadow: `0 0 30px ${c.color}22`,
                      }}>
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #cases > div > div:last-child > div {
            grid-template-columns: 1fr !important;
          }
          #cases > div > div:last-child > div > div {
            order: unset !important;
          }
        }
      `}</style>
    </section>
  )
}
