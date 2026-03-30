export default function CaseChart() {
  // KS Metais — CPL reduction + leads growth
  const months = [
    { label: 'MÊS 1', cpl: 10.00, leads: 42 },
    { label: 'MÊS 2', cpl: 5.80, leads: 98 },
    { label: 'MÊS 3', cpl: 3.40, leads: 187 },
    { label: 'MÊS 4', cpl: 2.24, leads: 381 },
  ]

  const maxLeads = 400
  const maxCPL = 12
  const barH = (v, max) => (v / max) * 100

  return (
    <section style={{
      padding: '100px 32px',
      borderTop: '1px solid var(--border)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Subtle glow bg */}
      <div style={{
        position: 'absolute', top: '20%', left: '60%',
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(34,197,94,0.04) 0%, transparent 70%)',
        filter: 'blur(80px)', pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: 1100, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr 1.2fr',
        gap: 64, alignItems: 'center',
      }} className="chart-grid">
        {/* Left — text */}
        <div>
          <p style={{
            fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--accent)', marginBottom: 20, fontWeight: 600,
          }}>
            Caso real
          </p>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 900,
            letterSpacing: '-0.04em', lineHeight: 1.05,
            marginBottom: 24,
          }}>
            Seu lead esta<br />
            <span style={{ color: 'var(--accent)', fontStyle: 'italic' }}>caro demais.</span>
          </h2>
          <p style={{
            fontSize: 'clamp(14px, 1.5vw, 16px)', color: 'var(--muted)',
            lineHeight: 1.7, marginBottom: 20,
          }}>
            A maioria das empresas paga caro por leads que nunca convertem.
            Campanhas mal estruturadas, publicos genericos e criativos fracos
            drenam o budget sem resultado.{' '}
            <strong style={{ color: 'var(--text)' }}>Com a estrategia certa,
            seu CPL cai e a qualidade dos leads sobe.</strong>
          </p>
          <p style={{
            fontSize: 13, color: 'var(--subtle)', lineHeight: 1.5,
            fontStyle: 'italic',
          }}>
            "A KS Metais gastava R$10 por lead com qualidade inconsistente.
            Em 30 dias, cortamos o CPL em 79% e triplicamos o volume."
          </p>
        </div>

        {/* Right — chart */}
        <div>
          <div style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            padding: 'clamp(24px, 3vw, 40px)',
            position: 'relative',
          }}>
            {/* Legend */}
            <div style={{
              display: 'flex', gap: 24, marginBottom: 32,
              justifyContent: 'flex-end',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 24, height: 10, borderRadius: 3,
                  background: 'linear-gradient(135deg, #22c55e, #4ade80)',
                }} />
                <span style={{ fontSize: 12, color: 'var(--muted)' }}>leads gerados</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 24, height: 10, borderRadius: 3,
                  background: 'linear-gradient(135deg, #ef4444, #f87171)',
                  opacity: 0.7,
                }} />
                <span style={{ fontSize: 12, color: 'var(--muted)' }}>custo por lead</span>
              </div>
            </div>

            {/* Chart area */}
            <div style={{
              display: 'flex', alignItems: 'flex-end', gap: 'clamp(16px, 3vw, 32px)',
              height: 220,
              borderBottom: '1px solid var(--border)',
              borderLeft: '1px solid var(--border)',
              padding: '0 8px',
              position: 'relative',
            }}>
              {/* Y axis arrow */}
              <div style={{
                position: 'absolute', left: -1, top: -8,
                width: 0, height: 0,
                borderLeft: '5px solid transparent',
                borderRight: '5px solid transparent',
                borderBottom: '8px solid var(--border)',
                transform: 'translateX(-4.5px)',
              }} />
              {/* X axis arrow */}
              <div style={{
                position: 'absolute', right: -8, bottom: -1,
                width: 0, height: 0,
                borderTop: '5px solid transparent',
                borderBottom: '5px solid transparent',
                borderLeft: '8px solid var(--border)',
                transform: 'translateY(4.5px)',
              }} />

              {months.map((m, i) => (
                <div key={m.label} style={{
                  flex: 1, display: 'flex', flexDirection: 'column',
                  alignItems: 'center', height: '100%',
                  justifyContent: 'flex-end',
                }}>
                  <div style={{
                    display: 'flex', gap: 4, alignItems: 'flex-end',
                    width: '100%', justifyContent: 'center',
                  }}>
                    {/* CPL bar (shrinks = good) */}
                    <div style={{
                      width: 'clamp(16px, 2.5vw, 28px)',
                      height: `${barH(m.cpl, maxCPL)}%`,
                      borderRadius: '4px 4px 0 0',
                      background: 'linear-gradient(180deg, #f87171, #ef4444)',
                      opacity: 0.55,
                      transition: 'height 1s ease',
                      transitionDelay: `${i * 0.15}s`,
                      position: 'relative',
                    }}>
                      {/* CPL value label */}
                      <div style={{
                        position: 'absolute', top: -20, left: '50%',
                        transform: 'translateX(-50%)', whiteSpace: 'nowrap',
                        fontSize: 10, fontWeight: 700, color: '#f87171',
                        fontFamily: "'JetBrains Mono', monospace",
                      }}>
                        R${m.cpl.toFixed(0) === m.cpl.toString() ? m.cpl.toFixed(0) : m.cpl.toFixed(2).replace('.', ',')}
                      </div>
                    </div>
                    {/* Leads bar (grows = good) */}
                    <div style={{
                      width: 'clamp(16px, 2.5vw, 28px)',
                      height: `${barH(m.leads, maxLeads)}%`,
                      borderRadius: '4px 4px 0 0',
                      background: 'linear-gradient(180deg, #4ade80, #22c55e)',
                      transition: 'height 1s ease',
                      transitionDelay: `${i * 0.15 + 0.05}s`,
                      position: 'relative',
                    }}>
                      {/* Leads value label */}
                      <div style={{
                        position: 'absolute', top: -20, left: '50%',
                        transform: 'translateX(-50%)', whiteSpace: 'nowrap',
                        fontSize: 10, fontWeight: 700, color: '#22c55e',
                        fontFamily: "'JetBrains Mono', monospace",
                      }}>
                        {m.leads}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* X labels */}
            <div style={{
              display: 'flex', gap: 'clamp(16px, 3vw, 32px)',
              padding: '12px 8px 0',
            }}>
              {months.map(m => (
                <div key={m.label} style={{
                  flex: 1, textAlign: 'center',
                  fontSize: 12, color: 'var(--muted)',
                  letterSpacing: '0.05em', fontWeight: 600,
                }}>
                  {m.label}
                </div>
              ))}
            </div>

            {/* Case badge */}
            <div style={{
              marginTop: 28, display: 'flex', alignItems: 'center',
              gap: 16, flexWrap: 'wrap',
              padding: '16px 20px',
              background: 'rgba(255,255,255,0.03)',
              borderRadius: 10,
              border: '1px solid var(--border)',
            }}>
              <div style={{
                padding: '6px 14px', borderRadius: 6,
                background: 'rgba(34,197,94,0.12)',
                border: '1px solid rgba(34,197,94,0.25)',
                display: 'flex', alignItems: 'center', gap: 8,
                flexShrink: 0,
              }}>
                <img src="/assets/img/ks_logo.png" alt="KS" style={{
                  height: 20, width: 'auto', objectFit: 'contain',
                  filter: 'brightness(1.5)',
                }} onError={e => { e.target.style.display = 'none' }} />
                <span style={{
                  fontSize: 13, fontWeight: 800, color: '#22c55e',
                  letterSpacing: '-0.01em',
                }}>
                  KS Metais
                </span>
                <span style={{ fontSize: 11, color: 'var(--muted)' }}>
                  — caso real
                </span>
              </div>
              <p style={{
                fontSize: 13, color: 'var(--muted)', lineHeight: 1.5,
                flex: 1, minWidth: 200,
              }}>
                Em 30 dias, CPL caiu de R$10 para{' '}
                <strong style={{ color: '#22c55e' }}>R$2,24</strong>{' '}
                e geramos <strong style={{ color: '#22c55e' }}>381 leads qualificados</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .chart-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  )
}
