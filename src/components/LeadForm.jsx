import { useState, useEffect } from 'react'
import { casesDetail } from '../data/casesDetail'
import CaseModal from './CaseModal'

const videos = [
  {
    id: '1176417772', title: 'Negãozin',
    metric: '19,8M views', tag: 'Creator · TikTok',
    summary: 'De 9K para 136K seguidores. 19,8M views e 868K no TikTok.',
    instagram: 'https://instagram.com/negaozin',
    caseId: 'neg',
  },
  {
    id: '1175273058', title: 'KS Metais',
    metric: '↓79% CPL', tag: 'B2B · Industrial',
    summary: 'CPL de $10 para $2,24 em 30 dias. 381 leads qualificados.',
    instagram: 'https://instagram.com/ksmetais',
    caseId: 'ks',
  },
  {
    id: '1175273109', title: 'Casa Tropical',
    metric: 'ROAS 6x', tag: 'Moda Premium',
    summary: 'ROAS 6x com conversão direta e collab com Saint Laurent.',
    instagram: 'https://instagram.com/casatropical',
    caseId: 'ct',
  },
]

const nichos = [
  'E-commerce', 'B2B / Industrial', 'SaaS', 'Infoproduto',
  'Serviços locais', 'Moda / Lifestyle', 'Saúde / Bem-estar', 'Outro',
]

const faturamentos = [
  'Até R$50K/mês', 'R$50K – R$200K/mês', 'R$200K – R$500K/mês',
  'R$500K – R$1M/mês', 'Acima de R$1M/mês',
]

const inputBase = {
  width: '100%',
  padding: '13px 16px',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 10,
  color: '#fff',
  fontSize: 14,
  fontFamily: "'Outfit', sans-serif",
  outline: 'none',
  transition: 'border-color 0.2s, background 0.2s',
}

export default function LeadForm() {
  const [sent, setSent] = useState(false)
  const [activeCase, setActiveCase] = useState(null)
  const [expandedVideo, setExpandedVideo] = useState(null)

  // Load Calendly widget script when form is sent
  useEffect(() => {
    if (!sent) return
    if (document.querySelector('script[src*="calendly"]')) return
    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.body.appendChild(script)
  }, [sent])

  const openCase = (caseId) => {
    const detail = casesDetail.find(c => c.id === caseId)
    if (detail) setActiveCase(detail)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const fd = new FormData(e.target)
    try {
      await fetch('https://formsubmit.co/ajax/pe.ruckert@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.fromEntries(fd)),
      })
    } catch (_) { /* fallback: still show success */ }
    setSent(true)
  }

  const focus = e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.background = 'rgba(255,255,255,0.06)' }
  const blur = e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.background = 'rgba(255,255,255,0.04)' }

  return (
    <>
      <section id="contato" style={{
        padding: '80px 32px',
        background: 'linear-gradient(180deg, var(--bg) 0%, var(--card) 100%)',
        borderBottom: '1px solid var(--border)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Aurora bg */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
        }}>
          <div style={{
            position: 'absolute',
            width: '120%', height: '120%',
            top: '-10%', left: '-10%',
            background: `
              radial-gradient(ellipse 35% 45% at 25% 40%, rgba(34,197,94,0.06) 0%, transparent 70%),
              radial-gradient(ellipse 30% 40% at 75% 60%, rgba(168,85,247,0.04) 0%, transparent 70%),
              radial-gradient(ellipse 25% 35% at 60% 30%, rgba(249,115,22,0.04) 0%, transparent 70%)
            `,
            filter: 'blur(60px)',
          }} />
        </div>

        {/* Section title */}
        <h2 style={{
          fontSize: 'clamp(32px, 5vw, 56px)',
          fontWeight: 400,
          letterSpacing: '-0.03em',
          textAlign: 'center',
          marginBottom: 56,
          maxWidth: 700,
          margin: '0 auto 56px',
          position: 'relative',
          zIndex: 1,
          fontStyle: 'italic',
        }}>
          Vamos escalar sua marca
        </h2>

        <div style={{
          maxWidth: 1200, margin: '0 auto',
          display: 'flex', gap: 56, alignItems: 'flex-start',
          flexWrap: 'wrap',
          position: 'relative',
          zIndex: 1,
        }}>

          {/* LEFT — Form */}
          <div style={{ flex: '1 1 360px', maxWidth: 440 }}>
            <div style={{
              display: 'inline-block',
              background: 'rgba(34,197,94,0.08)',
              border: '1px solid rgba(34,197,94,0.2)',
              borderRadius: 100,
              padding: '5px 14px',
              marginBottom: 24,
            }}>
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                Diagnóstico gratuito
              </span>
            </div>

            <h2 style={{
              fontSize: 'clamp(28px, 3.5vw, 38px)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
              marginBottom: 10,
              fontFamily: "'Syne', sans-serif",
            }}>
              Quer destravar resultados com tráfego pa
              <span style={{ color: 'var(--accent)' }}>go?</span>
            </h2>

            <p style={{
              fontSize: 14, color: 'var(--muted)', lineHeight: 1.5,
              marginBottom: 28,
            }}>
              Preencha os dados e conte sua situação.
            </p>

            {sent ? (
              <div style={{
                background: 'rgba(34,197,94,0.04)',
                border: '1px solid rgba(34,197,94,0.12)', borderRadius: 16,
                overflow: 'hidden',
                animation: 'calendlyReveal 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              }}>
                <div style={{ padding: '28px 24px 18px', textAlign: 'center' }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: '50%',
                    background: 'rgba(34,197,94,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 14px',
                    animation: 'checkPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both',
                  }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <p style={{
                    fontSize: 20, fontWeight: 800, marginBottom: 8,
                    fontFamily: "'Syne', sans-serif",
                    letterSpacing: '-0.02em',
                    animation: 'fadeSlideUp 0.5s ease 0.3s both',
                  }}>
                    Respostas recebidas!
                  </p>
                  <p style={{
                    fontSize: 14, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 4,
                    animation: 'fadeSlideUp 0.5s ease 0.45s both',
                  }}>
                    Enquanto analisamos seu negócio, aproveite e já agende um horário para conversarmos — seria interessante trocarmos uma ideia.
                  </p>
                </div>
                <div style={{
                  animation: 'fadeSlideUp 0.6s ease 0.55s both',
                }}>
                  <div
                    className="calendly-inline-widget"
                    data-url="https://calendly.com/ruckert_/30min?hide_event_type_details=1&hide_gdpr_banner=1"
                    style={{ minWidth: 280, height: 580 }}
                  />
                </div>

                <style>{`
                  @keyframes calendlyReveal {
                    from { opacity: 0; transform: scale(0.96) translateY(12px); }
                    to { opacity: 1; transform: scale(1) translateY(0); }
                  }
                  @keyframes checkPop {
                    from { opacity: 0; transform: scale(0.3); }
                    to { opacity: 1; transform: scale(1); }
                  }
                  @keyframes fadeSlideUp {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                  }
                `}</style>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <input type="hidden" name="_subject" value="Novo lead · Site Rückert D2C" />
                <input type="hidden" name="_template" value="table" />
                <input type="text" name="_honey" style={{ display: 'none' }} />
                <input name="name" type="text" placeholder="Nome completo" required style={inputBase} onFocus={focus} onBlur={blur} />
                <input name="email" type="email" placeholder="Seu melhor E-mail" required style={inputBase} onFocus={focus} onBlur={blur} />
                <input name="whatsapp" type="tel" placeholder="Seu WhatsApp (Com DDD)" required style={inputBase} onFocus={focus} onBlur={blur} />
                <div style={{ display: 'flex', gap: 10 }}>
                  <select name="niche" required defaultValue="" style={{
                    ...inputBase, appearance: 'none', cursor: 'pointer',
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%23555' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center',
                  }}>
                    <option value="" disabled>Nicho</option>
                    {nichos.map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                  <select name="revenue" required defaultValue="" style={{
                    ...inputBase, appearance: 'none', cursor: 'pointer',
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%23555' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center',
                  }}>
                    <option value="" disabled>Faturamento</option>
                    {faturamentos.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <textarea name="details" placeholder="Conte-nos um pouco da sua operação atual..." rows={3}
                  style={{ ...inputBase, resize: 'vertical', minHeight: 70 }} onFocus={focus} onBlur={blur} />
                <button type="submit" style={{
                  width: '100%', padding: '14px 24px',
                  background: 'var(--accent)', color: '#000', border: 'none',
                  borderRadius: 10, fontSize: 15, fontWeight: 800, cursor: 'pointer',
                  transition: 'opacity 0.2s, transform 0.2s',
                  fontFamily: "'Outfit', sans-serif", letterSpacing: '0.02em',
                }}
                  onMouseEnter={e => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}
                >
                  Enviar respostas →
                </button>
              </form>
            )}
          </div>

          {/* RIGHT — Video testimonials */}
          <div className="leadform-videos" style={{
            flex: '1 1 560px',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 16,
            minWidth: 0,
          }}>
            {videos.map((v) => (
              <div
                key={v.id}
                className="video-card"
                style={{
                  borderRadius: 16,
                  overflow: 'hidden',
                  background: '#0a0a0a',
                  border: '1px solid rgba(255,255,255,0.08)',
                  position: 'relative',
                  aspectRatio: '9 / 15',
                  transition: 'transform 0.3s, border-color 0.3s, box-shadow 0.3s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-4px) scale(1.01)'
                  e.currentTarget.style.borderColor = 'rgba(34,197,94,0.3)'
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(34,197,94,0.08)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <iframe
                  src={`https://player.vimeo.com/video/${v.id}?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=1&loop=1&background=1`}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%', height: '100%',
                    border: 'none',
                  }}
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                  allowFullScreen
                  title={v.title}
                />

                {/* Top metric badge */}
                <div style={{
                  position: 'absolute', top: 10, left: 10, zIndex: 4,
                  display: 'flex', gap: 6,
                }}>
                  <div style={{
                    background: 'rgba(34,197,94,0.15)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(34,197,94,0.3)',
                    borderRadius: 100,
                    padding: '4px 10px',
                    fontSize: 10,
                    fontWeight: 700,
                    color: 'var(--accent)',
                    fontFamily: "'JetBrains Mono', monospace",
                    letterSpacing: '0.02em',
                  }}>
                    {v.metric}
                  </div>
                </div>

                {/* Bottom info + actions */}
                <div style={{
                  position: 'absolute',
                  bottom: 0, left: 0, right: 0,
                  zIndex: 3,
                  background: 'linear-gradient(0deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.85) 60%, transparent 100%)',
                  padding: '40px 12px 0',
                }}>
                  {/* Info */}
                  <div style={{ marginBottom: 10, padding: '0 2px' }}>
                    <div style={{
                      fontSize: 14, fontWeight: 800, color: '#fff',
                      fontFamily: "'Syne', sans-serif",
                      letterSpacing: '-0.01em',
                      marginBottom: 2,
                    }}>
                      {v.title}
                    </div>
                    <div style={{
                      fontSize: 10, color: 'rgba(255,255,255,0.45)',
                      letterSpacing: '0.08em', textTransform: 'uppercase',
                      fontFamily: "'JetBrains Mono', monospace",
                    }}>
                      {v.tag}
                    </div>
                  </div>

                  {/* Action buttons — modern style */}
                  <div style={{
                    display: 'flex', gap: 6,
                    paddingBottom: 12,
                  }}>
                    <button
                      onClick={() => openCase(v.caseId)}
                      style={{
                        flex: 1,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
                        padding: '8px 0',
                        fontSize: 10, fontWeight: 700,
                        color: '#000',
                        border: 'none',
                        borderRadius: 8,
                        cursor: 'pointer',
                        letterSpacing: '0.04em',
                        transition: 'all 0.2s',
                        background: 'var(--accent)',
                        fontFamily: "'Outfit', sans-serif",
                        textTransform: 'uppercase',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = '#2dd468'
                        e.currentTarget.style.transform = 'translateY(-1px)'
                        e.currentTarget.style.boxShadow = '0 4px 16px rgba(34,197,94,0.25)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = 'var(--accent)'
                        e.currentTarget.style.transform = 'translateY(0)'
                        e.currentTarget.style.boxShadow = 'none'
                      }}
                    >
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                      </svg>
                      Ver case
                    </button>

                    <a
                      href={v.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        flex: 1,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
                        padding: '8px 0',
                        fontSize: 10, fontWeight: 700,
                        color: '#fff',
                        textDecoration: 'none',
                        letterSpacing: '0.04em',
                        transition: 'all 0.2s',
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: 8,
                        fontFamily: "'Outfit', sans-serif",
                        textTransform: 'uppercase',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.15)'
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'
                        e.currentTarget.style.transform = 'translateY(-1px)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                        e.currentTarget.style.transform = 'translateY(0)'
                      }}
                    >
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" />
                        <circle cx="12" cy="12" r="5" />
                        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                      </svg>
                      Instagram
                    </a>
                  </div>
                </div>

                {/* Expand/fullscreen button */}
                <button
                  onClick={() => setExpandedVideo(v)}
                  style={{
                    position: 'absolute', top: 10, right: 10, zIndex: 4,
                    width: 30, height: 30, borderRadius: 8,
                    background: 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#fff', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s',
                    opacity: 0.7,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.opacity = '1'
                    e.currentTarget.style.background = 'rgba(34,197,94,0.2)'
                    e.currentTarget.style.borderColor = 'rgba(34,197,94,0.4)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.opacity = '0.7'
                    e.currentTarget.style.background = 'rgba(0,0,0,0.5)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 3 21 3 21 9" />
                    <polyline points="9 21 3 21 3 15" />
                    <line x1="21" y1="3" x2="14" y2="10" />
                    <line x1="3" y1="21" x2="10" y2="14" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            #contato > div {
              flex-direction: column !important;
            }
            #contato > div > div:first-child {
              max-width: 100% !important;
            }
          }
        `}</style>
      </section>

      {/* Video Fullscreen Lightbox */}
      {expandedVideo && (
        <>
          {/* Dark overlay — no blur to avoid iframe issues */}
          <div
            onClick={() => setExpandedVideo(null)}
            style={{
              position: 'fixed', inset: 0, zIndex: 10000,
              background: 'rgba(0,0,0,0.92)',
              animation: 'videoLightboxIn 0.25s ease',
            }}
          />

          {/* Content container */}
          <div
            style={{
              position: 'fixed', inset: 0, zIndex: 10001,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              padding: 24,
              pointerEvents: 'none',
            }}
          >
            {/* Close button */}
            <button
              onClick={() => setExpandedVideo(null)}
              style={{
                position: 'fixed', top: 24, right: 24,
                width: 44, height: 44, borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: '#fff', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background 0.2s',
                zIndex: 10002,
                pointerEvents: 'auto',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            </button>

            {/* Video container */}
            <div style={{
              width: 'min(400px, 80vw)',
              aspectRatio: '9 / 16',
              borderRadius: 18,
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 20px 80px rgba(0,0,0,0.6)',
              pointerEvents: 'auto',
              background: '#000',
            }}>
              <iframe
                key={expandedVideo.id}
                src={`https://player.vimeo.com/video/${expandedVideo.id}?badge=0&autopause=0&player_id=0&app_id=58479`}
                style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                allowFullScreen
                title={expandedVideo.title}
              />
            </div>

            {/* Label + metric */}
            <div style={{
              marginTop: 18, textAlign: 'center',
              display: 'flex', alignItems: 'center', gap: 12,
              pointerEvents: 'auto',
            }}>
              <span style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 18, fontWeight: 800, color: '#fff',
              }}>
                {expandedVideo.title}
              </span>
              <span style={{
                background: 'rgba(34,197,94,0.15)',
                border: '1px solid rgba(34,197,94,0.3)',
                borderRadius: 100, padding: '4px 12px',
                fontSize: 12, fontWeight: 700,
                color: 'var(--accent)',
                fontFamily: "'JetBrains Mono', monospace",
              }}>
                {expandedVideo.metric}
              </span>
            </div>

            {/* Action buttons */}
            <div style={{ marginTop: 14, display: 'flex', gap: 10, pointerEvents: 'auto' }}>
              <button
                onClick={() => { setExpandedVideo(null); openCase(expandedVideo.caseId) }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '10px 20px',
                  background: 'var(--accent)', color: '#000',
                  border: 'none', borderRadius: 10,
                  fontSize: 13, fontWeight: 700, cursor: 'pointer',
                  fontFamily: "'Outfit', sans-serif",
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#2dd468'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
                Ver case completo
              </button>
              <a
                href={expandedVideo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '10px 20px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#fff', borderRadius: 10,
                  fontSize: 13, fontWeight: 700,
                  fontFamily: "'Outfit', sans-serif",
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)' }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
                Instagram
              </a>
            </div>
          </div>
        </>
      )}

      <style>{`
        @keyframes videoLightboxIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @media (max-width: 768px) {
          .leadform-videos {
            display: none !important;
          }
        }
      `}</style>

      {activeCase && (
        <CaseModal caseData={activeCase} onClose={() => setActiveCase(null)} />
      )}
    </>
  )
}
