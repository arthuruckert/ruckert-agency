export default function CaseChart() {
  const CHART_H = 200

  const months = [
    { label: 'MÊS 1', cpl: 11.00, leads: 42 },
    { label: 'MÊS 2', cpl: 5.80,  leads: 98 },
    { label: 'MÊS 3', cpl: 3.40,  leads: 187 },
    { label: 'MÊS 4', cpl: 1.80,  leads: 381 },
  ]

  const maxLeads = 420
  const maxCPL   = 13

  const cplPx   = (v) => Math.round((v / maxCPL)   * CHART_H)
  const leadsPx = (v) => Math.round((v / maxLeads)  * CHART_H)
  const fmtCpl  = (v) => `$${v.toFixed(2).replace('.', ',')}`

  return (
    <section style={{
      padding: 'clamp(60px, 8vw, 100px) clamp(16px, 4vw, 32px)',
      borderTop: '1px solid var(--border)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* glow */}
      <div style={{
        position: 'absolute', top: '20%', left: '60%',
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(34,197,94,0.05) 0%, transparent 70%)',
        filter: 'blur(80px)', pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: 1100, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr 1.25fr',
        gap: 64, alignItems: 'center',
      }} className="chart-grid">

        {/* ── LEFT: texto ── */}
        <div>
          <p style={{
            fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--accent)', marginBottom: 20, fontWeight: 600,
          }}>
            Caso real · KS Metais
          </p>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 900,
            letterSpacing: '-0.04em', lineHeight: 1.05,
            marginBottom: 24,
          }}>
            Seu lead está<br />
            <span style={{ color: 'var(--accent)', fontStyle: 'italic' }}>caro demais.</span>
          </h2>
          <p style={{
            fontSize: 'clamp(14px, 1.5vw, 16px)', color: 'var(--muted)',
            lineHeight: 1.7, marginBottom: 28,
          }}>
            A maioria das empresas paga caro por leads que nunca convertem.
            Campanhas mal estruturadas, públicos genéricos e criativos fracos
            drenam o budget sem resultado.{' '}
            <strong style={{ color: 'var(--text)' }}>
              Com a estratégia certa, seu CPL cai e a qualidade dos leads sobe.
            </strong>
          </p>

          {/* Antes / Depois pill */}
          <div style={{
            display: 'inline-flex', alignItems: 'stretch',
            borderRadius: 12, overflow: 'hidden',
            border: '1px solid var(--border)',
            fontSize: 13, fontWeight: 700,
          }}>
            <div style={{
              padding: '14px 20px',
              background: 'rgba(239,68,68,0.08)',
              borderRight: '1px solid var(--border)',
              display: 'flex', flexDirection: 'column', gap: 4,
            }}>
              <span style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#f87171', opacity: 0.7 }}>Antes</span>
              <span style={{ fontSize: 22, fontWeight: 900, color: '#f87171', letterSpacing: '-0.03em', fontFamily: "'JetBrains Mono', monospace" }}>$11<span style={{ fontSize: 13 }}>/lead</span></span>
            </div>
            <div style={{
              padding: '14px 20px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'rgba(255,255,255,0.02)',
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
            <div style={{
              padding: '14px 20px',
              background: 'rgba(34,197,94,0.08)',
              borderLeft: '1px solid var(--border)',
              display: 'flex', flexDirection: 'column', gap: 4,
            }}>
              <span style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#22c55e', opacity: 0.8 }}>Depois</span>
              <span style={{ fontSize: 22, fontWeight: 900, color: '#22c55e', letterSpacing: '-0.03em', fontFamily: "'JetBrains Mono', monospace" }}>$1,50<span style={{ fontSize: 13 }}>–$2</span></span>
            </div>
          </div>
        </div>

        {/* ── RIGHT: chart ── */}
        <div>
          <div style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            padding: 'clamp(20px, 3vw, 36px)',
          }}>

            {/* Legend */}
            <div style={{ display: 'flex', gap: 20, marginBottom: 28, justifyContent: 'flex-end' }}>
              {[
                { color: '#22c55e', label: 'leads gerados' },
                { color: '#ef4444', label: 'custo por lead' },
              ].map(({ color, label }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <div style={{ width: 22, height: 8, borderRadius: 3, background: color, opacity: color === '#ef4444' ? 0.7 : 1 }} />
                  <span style={{ fontSize: 11, color: 'var(--muted)' }}>{label}</span>
                </div>
              ))}
            </div>

            {/* Chart area */}
            <div style={{
              position: 'relative',
              height: CHART_H,
              borderBottom: '1px solid var(--border)',
              borderLeft: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'flex-end',
              padding: '0 12px',
              gap: 0,
            }}>
              {/* Y arrow */}
              <div style={{ position: 'absolute', left: -1, top: -8, width: 0, height: 0, borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderBottom: '8px solid var(--border)', transform: 'translateX(-4.5px)' }} />
              {/* X arrow */}
              <div style={{ position: 'absolute', right: -8, bottom: -1, width: 0, height: 0, borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderLeft: '8px solid var(--border)', transform: 'translateY(4.5px)' }} />

              {months.map((m, i) => (
                <div key={m.label} style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  gap: 5,
                  height: '100%',
                }}>
                  {/* CPL bar */}
                  <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
                    <span className="bar-label" style={{
                      fontSize: 9, fontWeight: 700, color: '#f87171',
                      fontFamily: "'JetBrains Mono', monospace",
                      marginBottom: 4, whiteSpace: 'nowrap',
                    }}>
                      {fmtCpl(m.cpl)}
                    </span>
                    <div style={{
                      width: 'clamp(14px, 2.2vw, 26px)',
                      height: cplPx(m.cpl),
                      borderRadius: '4px 4px 0 0',
                      background: 'linear-gradient(180deg, #f87171 0%, #ef4444 100%)',
                      opacity: 0.65,
                    }} />
                  </div>

                  {/* Leads bar */}
                  <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
                    <span className="bar-label" style={{
                      fontSize: 9, fontWeight: 700, color: '#22c55e',
                      fontFamily: "'JetBrains Mono', monospace",
                      marginBottom: 4, whiteSpace: 'nowrap',
                    }}>
                      {m.leads}
                    </span>
                    <div style={{
                      width: 'clamp(14px, 2.2vw, 26px)',
                      height: leadsPx(m.leads),
                      borderRadius: '4px 4px 0 0',
                      background: 'linear-gradient(180deg, #4ade80 0%, #22c55e 100%)',
                    }} />
                  </div>
                </div>
              ))}
            </div>

            {/* X labels */}
            <div style={{ display: 'flex', padding: '10px 12px 0' }}>
              {months.map(m => (
                <div key={m.label} style={{
                  flex: 1, textAlign: 'center',
                  fontSize: 11, color: 'var(--muted)',
                  letterSpacing: '0.05em', fontWeight: 600,
                }}>
                  {m.label}
                </div>
              ))}
            </div>

            {/* Case badge */}
            <div style={{
              marginTop: 24,
              padding: '16px 18px',
              background: 'rgba(34,197,94,0.04)',
              borderRadius: 10,
              border: '1px solid rgba(34,197,94,0.15)',
              display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap',
            }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '5px 12px', borderRadius: 6,
                background: 'rgba(34,197,94,0.1)',
                border: '1px solid rgba(34,197,94,0.2)',
                flexShrink: 0,
              }}>
                <img src="/assets/img/ks_logo.png" alt="KS" style={{ height: 18, width: 'auto', objectFit: 'contain', filter: 'brightness(1.5)' }} onError={e => { e.target.style.display = 'none' }} />
                <span style={{ fontSize: 12, fontWeight: 800, color: '#22c55e' }}>KS Metais</span>
                <span style={{ fontSize: 10, color: 'var(--muted)' }}>caso real</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.5, flex: 1, minWidth: 160 }}>
                Gastava <strong style={{ color: '#f87171' }}>$11/lead</strong>. Chegamos a{' '}
                <strong style={{ color: '#22c55e' }}>$1,50–$2,24/lead</strong> com{' '}
                <strong style={{ color: '#22c55e' }}>381 leads qualificados</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .chart-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
        @media (max-width: 420px) {
          .bar-label {
            display: none !important;
          }
        }
      `}</style>
    </section>
  )
}
