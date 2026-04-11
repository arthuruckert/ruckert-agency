import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations'

const MAILTO = 'mailto:pe.ruckert@gmail.com?subject=Diagnóstico%20Gratuito%20%C2%B7%20Lead%20Gen&body=Olá%20equipe%20Rückert%2C%0A%0AQuero%20agendar%20meu%20diagnóstico%20gratuito.%0A%0AMeu%20nome%3A%0AMinha%20empresa%3A%0AInvestimento%20atual%20em%20ads%3A%0A%0AAguardo%20retorno!'

const steps = [
  { num: '01', title: 'Diagnóstico', desc: 'Identificamos onde o dinheiro está sendo desperdiçado.' },
  { num: '02', title: 'Estratégia', desc: 'Estrutura de funil, públicos e criativos com base em dados.' },
  { num: '03', title: 'Execução', desc: 'Lançamos, testamos e otimizamos continuamente.' },
  { num: '04', title: 'Escala', desc: 'Validado, escalamos sem quebrar o que funciona.' },
]

const idealFor = [
  'Empresas que investem R$5K+ por mês em tráfego pago',
  'Negócios B2B, SaaS ou e-commerce que dependem de leads',
  'Marcas cansadas de CPL alto e leads frios',
  'Empresas prontas para escalar com previsibilidade',
]

export default function DemoCall() {
  const { lang } = useLanguage()
  const t = translations[lang].demoCall

  return (
    <section id="process" style={{
      padding: '100px 32px',
      borderTop: '1px solid var(--border)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Subtle glow */}
      <div style={{
        position: 'absolute',
        width: 500, height: 500,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(34,197,94,0.03) 0%, transparent 70%)',
        top: '20%', left: '50%',
        transform: 'translateX(-50%)',
        filter: 'blur(80px)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <p style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 16 }}>
            {t.label}
          </p>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800,
            letterSpacing: '-0.03em',
          }}>
            {t.headline1}{' '}
            <span style={{ color: 'var(--accent)' }}>{t.headlineAccent}</span>
          </h2>
        </div>

        {/* 4 Steps — horizontal */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 2,
          marginBottom: 64,
          borderRadius: 16,
          overflow: 'hidden',
        }} className="steps-grid">
          {t.steps.map((s, i) => (
            <div key={s.num} style={{
              padding: '28px 24px',
              background: 'rgba(255,255,255,0.02)',
              borderRight: i < 3 ? '1px solid var(--border)' : 'none',
              position: 'relative',
            }}>
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                marginBottom: 16,
              }}>
                <span style={{
                  fontSize: 28, fontWeight: 900, letterSpacing: '-0.03em',
                  color: 'var(--accent)', opacity: 0.3,
                }}>{s.num}</span>
                {i < 3 && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" style={{ opacity: 0.3 }}>
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                )}
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 8 }}>
                {s.title}
              </h3>
              <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Block — diagnóstico */}
        <div style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: 20,
          padding: 'clamp(32px, 4vw, 56px)',
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: 48,
          alignItems: 'center',
        }} className="demo-cta-grid">

          {/* Left */}
          <div>
            <h3 style={{
              fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 900,
              letterSpacing: '-0.03em', lineHeight: 1.1,
              marginBottom: 20,
            }}>
              {t.ctaHeadline1}{' '}
              <span style={{ color: 'var(--accent)' }}>{t.ctaHeadlineAccent}</span>
            </h3>
            <p style={{
              fontSize: 14, color: 'var(--muted)', lineHeight: 1.7,
              marginBottom: 32,
            }}>
              {t.ctaDesc}
            </p>
            <a
              href="#contato"
              style={{
                display: 'inline-block',
                background: 'var(--accent)',
                color: '#000',
                padding: '16px 36px',
                borderRadius: 100,
                fontSize: 14,
                fontWeight: 800,
                textDecoration: 'none',
                letterSpacing: '0.02em',
                transition: 'all 0.3s',
                boxShadow: '0 0 20px rgba(34,197,94,0.15)',
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 30px rgba(34,197,94,0.3)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 0 20px rgba(34,197,94,0.15)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              {t.cta}
            </a>
          </div>

          {/* Right — ideal for */}
          <div style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border)',
            borderRadius: 14,
            padding: '32px 28px',
          }}>
            <h4 style={{
              fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em',
              marginBottom: 24, color: 'var(--text)',
            }}>
              {t.idealTitle}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {t.idealFor.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <div style={{
                    minWidth: 20, height: 20, borderRadius: '50%',
                    background: 'var(--accent)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginTop: 2,
                  }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .steps-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .demo-cta-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .steps-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
