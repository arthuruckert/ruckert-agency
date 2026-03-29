const services = [
  {
    icon: '◈',
    title: 'Lead Generation',
    desc: 'Campanhas focadas em gerar leads qualificados com custo controlado. Formulários, landing pages e funis otimizados para conversão — do clique ao lead.',
    items: ['Campanhas de formulário Meta', 'Landing pages de alta conversão', 'Integração com CRM', 'Qualificação de leads por funil'],
  },
  {
    icon: '◉',
    title: 'Creative Strategy',
    desc: 'Criativos que capturam atenção e geram ação. VSLs, UGC e hooks desenvolvidos com base em dados — cada variável tem hipótese, teste e resultado.',
    items: ['VSL & Video Ads', 'UGC & Conteúdo nativo', 'Copywriting de resposta direta', 'Hooks de alta conversão'],
  },
  {
    icon: '✦',
    title: 'Social Media',
    desc: 'Gestão estratégica de redes sociais para construir autoridade e gerar demanda orgânica. Conteúdo posicionado para atrair, engajar e converter.',
    items: ['Planejamento de conteúdo', 'Design de feed & stories', 'Growth orgânico', 'Gestão de comunidade'],
  },
  {
    icon: '◎',
    title: 'Escala & Performance',
    desc: 'Metodologia para crescer o budget sem perder eficiência. Validação de campanhas, expansão de mercados e construção de uma máquina de aquisição previsível.',
    items: ['Expansão multi-mercado', 'Atribuição e tracking avançado', 'Otimização de CPL contínua', 'Escala internacional'],
  },
]

export default function Services() {
  return (
    <section id="services" style={{ padding: '100px 32px', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div style={{ marginBottom: 64 }}>
          <p style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 16 }}>
            O que fazemos
          </p>
          <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.03em', maxWidth: 600 }}>
            Geração de leads que{' '}
            <span style={{ color: 'var(--accent)' }}>paga o investimento.</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 2 }}>
          {services.map((s) => (
            <div key={s.title} style={{
              background: 'var(--card)', padding: '40px 32px',
              border: '1px solid var(--border)', borderRadius: 12,
              transition: 'background 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--card2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--card)'}
            >
              <div style={{ fontSize: 28, marginBottom: 20, color: 'var(--accent)' }}>{s.icon}</div>
              <h3 style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 12 }}>{s.title}</h3>
              <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 28 }}>{s.desc}</p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {s.items.map(item => (
                  <li key={item} style={{ fontSize: 12, color: 'var(--subtle)', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0, display: 'inline-block' }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
