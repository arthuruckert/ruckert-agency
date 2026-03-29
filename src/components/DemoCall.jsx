const MAILTO = 'mailto:pe.ruckert@gmail.com?subject=Diagnóstico%20Gratuito%20%C2%B7%20Lead%20Gen&body=Olá%20equipe%20Rückert%2C%0A%0AQuero%20agendar%20meu%20diagnóstico%20gratuito.%0A%0AMeu%20nome%3A%0AMinha%20empresa%3A%0AInvestimento%20atual%20em%20ads%3A%0A%0AAguardo%20retorno!'

const callTopics = [
  'Diagnóstico completo da sua conta Meta Ads — onde está vazando budget',
  'Estratégias de lead gen que nossa equipe aplica em contas ativas agora',
  'Os próximos passos para reduzir seu CPL e aumentar a qualidade dos leads',
]

const idealFor = [
  'Empresas que investem R$5K+ por mês em tráfego pago',
  'Negócios B2B, SaaS ou e-commerce que dependem de leads',
  'Marcas que estão cansadas de CPL alto e leads frios',
  'Empresas prontas para escalar com previsibilidade',
  'Quem quer um especialista focado 100% em resultado',
]

export default function DemoCall() {
  return (
    <section style={{
      padding: '100px 32px',
      borderTop: '1px solid var(--border)',
      background: 'var(--bg)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* accent line */}
        <div style={{
          height: 2,
          background: 'linear-gradient(90deg, var(--accent), transparent)',
          borderRadius: 2,
          marginBottom: 64,
          maxWidth: 400,
        }} />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 48,
          alignItems: 'start',
        }}>

          {/* LEFT — what happens in the call */}
          <div>
            <h2 style={{
              fontSize: 'clamp(32px, 4vw, 44px)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              marginBottom: 20,
            }}>
              Agende seu{' '}
              <span style={{ color: 'var(--accent)' }}>diagnóstico gratuito.</span>
            </h2>

            <p style={{
              fontSize: 14, color: 'var(--accent)', fontWeight: 600,
              letterSpacing: '0.02em', marginBottom: 32,
            }}>
              Nessa conversa, vamos cobrir:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {callTopics.map((topic, i) => (
                <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{
                    minWidth: 28, height: 28, borderRadius: '50%',
                    background: 'rgba(255,255,255,0.06)', color: 'var(--accent)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 800,
                  }}>
                    {i + 1}
                  </div>
                  <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.6 }}>
                    {topic}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#contato"
              style={{
                display: 'inline-block',
                marginTop: 40,
                background: 'var(--accent)',
                color: '#fff',
                padding: '16px 36px',
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 800,
                textDecoration: 'none',
                letterSpacing: '0.02em',
                transition: 'opacity 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              QUERO MEU DIAGNÓSTICO →
            </a>
          </div>

          {/* RIGHT — ideal for checklist */}
          <div style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            padding: '40px 36px',
          }}>
            <h3 style={{
              fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em',
              marginBottom: 32,
            }}>
              Ideal para:
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {idealFor.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{
                    minWidth: 22, height: 22, borderRadius: '50%',
                    background: 'var(--accent)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    marginTop: 1,
                  }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.8)', lineHeight: 1.5 }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
