const tags = [
  'Gestao de trafego orientada por performance',
  'Analise interna de dados',
  'Pesquisa de mercado',
  'Gameplan estrategico',
  'Estrutura de funil Meta Ads',
  'Otimizacao de CPL',
  'Criativos baseados em dados',
  'Integracao com CRM',
  'Escala multi-mercado',
  'Qualificacao de leads',
]

function TagMarquee({ items, direction = 'left', duration = 30 }) {
  const repeated = [...items, ...items, ...items, ...items]
  return (
    <div style={{
      overflow: 'hidden',
      maskImage: 'linear-gradient(90deg, transparent, black 5%, black 95%, transparent)',
      WebkitMaskImage: 'linear-gradient(90deg, transparent, black 5%, black 95%, transparent)',
    }}>
      <div
        className={`tag-marquee tag-marquee-${direction}`}
        style={{
          display: 'flex', gap: 12,
          width: 'max-content',
          animationDuration: `${duration}s`,
        }}
      >
        {repeated.map((tag, i) => (
          <div key={i} style={{
            flexShrink: 0,
            padding: '12px 24px',
            borderRadius: 100,
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'rgba(255,255,255,0.03)',
            backdropFilter: 'blur(8px)',
            fontSize: 13, fontWeight: 500,
            color: 'rgba(255,255,255,0.6)',
            whiteSpace: 'nowrap',
            letterSpacing: '0.01em',
          }}>
            {tag}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ExpertiseBar() {
  return (
    <section style={{
      padding: '100px 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Aurora background */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
      }}>
        <div style={{
          position: 'absolute',
          width: '120%', height: '120%',
          top: '-10%', left: '-10%',
          background: `
            radial-gradient(ellipse 40% 50% at 30% 50%, rgba(34,197,94,0.08) 0%, transparent 70%),
            radial-gradient(ellipse 35% 45% at 70% 50%, rgba(249,115,22,0.06) 0%, transparent 70%),
            radial-gradient(ellipse 30% 40% at 50% 30%, rgba(59,130,246,0.04) 0%, transparent 70%)
          `,
          filter: 'blur(60px)',
        }} />
      </div>

      <div style={{
        maxWidth: 800, margin: '0 auto', textAlign: 'center',
        padding: '0 32px', marginBottom: 48,
        position: 'relative', zIndex: 1,
      }}>
        <h2 style={{
          fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 400,
          letterSpacing: '-0.02em', lineHeight: 1.2,
        }}>
          Seu negocio{' '}
          <strong style={{ fontWeight: 900 }}>na mao de quem entende.</strong>
        </h2>
        <p style={{
          fontSize: 'clamp(14px, 1.8vw, 18px)', color: 'var(--muted)',
          lineHeight: 1.6, marginTop: 20,
          fontWeight: 400,
        }}>
          <strong style={{ color: 'var(--text)' }}>Nosso time reune especialistas em marketing e performance</strong> para
          atuar de forma precisa em cada etapa da sua operacao.
        </p>
        <p style={{
          fontSize: 14, color: 'var(--subtle)', marginTop: 12,
        }}>
          Atendemos marcas nichadas com metodologia propria para acompanhar dados e metricas em tempo real.
        </p>
      </div>

      {/* Scrolling tags */}
      <div style={{
        display: 'flex', flexDirection: 'column', gap: 12,
        position: 'relative', zIndex: 1,
      }}>
        <TagMarquee items={tags.slice(0, 5)} direction="left" duration={35} />
        <TagMarquee items={tags.slice(5)} direction="right" duration={40} />
      </div>

      <style>{`
        @keyframes tagLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes tagRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .tag-marquee {
          will-change: transform;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        .tag-marquee-left { animation-name: tagLeft; }
        .tag-marquee-right { animation-name: tagRight; }
      `}</style>
    </section>
  )
}
