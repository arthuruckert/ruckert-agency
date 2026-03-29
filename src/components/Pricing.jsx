import { useState } from 'react'
import PixModal from './PixModal'

const plans = [
  {
    name: 'Growth',
    subtitle: 'Gestão completa + criativos para escalar seus leads',
    price: 'R$4.500',
    period: '/mês',
    popular: true,
    features: [
      'Setup completo da conta Meta Ads',
      'Campanhas ilimitadas',
      'Criativos em vídeo + estático (até 8/mês)',
      'Testes A/B de criativos e copy',
      'Criação de públicos e segmentação',
      'Integração com CRM',
      'Otimização 2x por semana',
      'Relatório semanal + call mensal',
      'Suporte prioritário via WhatsApp',
    ],
  },
  {
    name: 'Scale',
    subtitle: 'Para marcas prontas para dominar seu mercado',
    price: 'R$8.000',
    period: '/mês',
    popular: false,
    features: [
      'Tudo do Growth',
      'Creative strategy completa',
      'Produção de VSL e UGC ads',
      'Expansão multi-mercado / internacional',
      'Tracking avançado (API de conversões)',
      'Análise de concorrência mensal',
      'Dashboard em tempo real',
      'Call semanal de alinhamento',
      'Suporte 7 dias por semana',
    ],
  },
]

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

export default function Pricing() {
  const [pixPlan, setPixPlan] = useState(null)

  return (
    <section id="pricing" style={{
      padding: '100px 32px',
      borderTop: '1px solid var(--border)',
      background: 'var(--bg)',
    }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>

        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{
            fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--accent)', marginBottom: 16, fontWeight: 600,
          }}>
            Investimento
          </p>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 700,
            letterSpacing: '-0.03em', marginBottom: 16,
          }}>
            Planos transparentes.{' '}
            <span style={{ color: 'var(--accent)' }}>Resultado real.</span>
          </h2>
          <p style={{
            fontSize: 15, color: 'var(--muted)', lineHeight: 1.6,
            maxWidth: 520, margin: '0 auto',
          }}>
            Sem contrato de fidelidade. Sem taxa escondida. Você fica porque os resultados falam.
          </p>
        </div>

        {/* 2 Main Plans */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 20,
          alignItems: 'stretch',
          marginBottom: 24,
        }}>
          {plans.map((plan) => (
            <div
              key={plan.name}
              style={{
                background: plan.popular ? 'var(--card2)' : 'var(--card)',
                border: plan.popular ? '2px solid var(--accent)' : '1px solid var(--border)',
                borderRadius: 16,
                padding: '40px 32px',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                transition: 'border-color 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => {
                if (!plan.popular) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
                e.currentTarget.style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={e => {
                if (!plan.popular) e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute', top: -13, left: '50%', transform: 'translateX(-50%)',
                  background: 'var(--accent)', color: '#000',
                  fontSize: 11, fontWeight: 800, letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '5px 16px', borderRadius: 100,
                }}>
                  Mais popular
                </div>
              )}

              <h3 style={{
                fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em',
                marginBottom: 8,
              }}>
                {plan.name}
              </h3>

              <p style={{
                fontSize: 13, color: 'var(--muted)', lineHeight: 1.5,
                marginBottom: 24,
              }}>
                {plan.subtitle}
              </p>

              <div style={{ marginBottom: 32 }}>
                <span style={{
                  fontSize: 40, fontWeight: 900, letterSpacing: '-0.03em',
                  color: 'var(--text)',
                  fontFamily: "'JetBrains Mono', monospace",
                }}>
                  {plan.price}
                </span>
                <span style={{ fontSize: 15, color: 'var(--muted)', fontWeight: 500 }}>
                  {plan.period}
                </span>
              </div>

              <div style={{
                display: 'flex', flexDirection: 'column', gap: 14,
                marginBottom: 36, flex: 1,
              }}>
                {plan.features.map((f, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <Check />
                    <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', lineHeight: 1.4 }}>
                      {f}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setPixPlan(plan)}
                style={{
                  display: 'block', textAlign: 'center', width: '100%',
                  padding: '14px 24px', borderRadius: 8,
                  fontSize: 14, fontWeight: 800,
                  letterSpacing: '0.02em',
                  cursor: 'pointer',
                  transition: 'opacity 0.2s, transform 0.2s',
                  background: plan.popular ? 'var(--accent)' : 'transparent',
                  color: plan.popular ? '#000' : 'var(--text)',
                  border: plan.popular ? '1px solid var(--accent)' : '1px solid var(--border)',
                }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '0.85'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                Pagar com PIX →
              </button>
            </div>
          ))}
        </div>

        {/* Landing Page Add-on */}
        <div style={{
          border: '1px solid var(--border)',
          borderRadius: 16,
          padding: '28px 36px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 20,
          background: 'rgba(255,255,255,0.02)',
          transition: 'border-color 0.3s',
        }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: 'rgba(34,197,94,0.08)',
              border: '1px solid rgba(34,197,94,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18" />
                <path d="M9 21V9" />
              </svg>
            </div>
            <div>
              <h4 style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-0.01em', marginBottom: 4 }}>
                Landing Page de Alta Conversão
              </h4>
              <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.5 }}>
                Construção completa de landing page otimizada para captura de leads. Valor único, pagamento à parte.
              </p>
            </div>
          </div>

          <a
            href="#contato"
            style={{
              padding: '10px 24px', borderRadius: 8,
              fontSize: 13, fontWeight: 700,
              textDecoration: 'none',
              color: 'var(--accent)',
              border: '1px solid rgba(34,197,94,0.3)',
              background: 'rgba(34,197,94,0.06)',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(34,197,94,0.12)'; e.currentTarget.style.borderColor = 'rgba(34,197,94,0.5)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(34,197,94,0.06)'; e.currentTarget.style.borderColor = 'rgba(34,197,94,0.3)' }}
          >
            Solicitar orçamento →
          </a>
        </div>

        <p style={{
          textAlign: 'center', fontSize: 13, color: 'var(--muted)',
          marginTop: 32, lineHeight: 1.6,
        }}>
          * Valores de adspend (investimento em mídia) não inclusos. Todos os planos incluem setup inicial sem custo adicional.
        </p>
      </div>

      <style>{`
        @media (max-width: 700px) {
          #pricing > div > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      {pixPlan && (
        <PixModal plan={pixPlan} onClose={() => setPixPlan(null)} />
      )}
    </section>
  )
}
