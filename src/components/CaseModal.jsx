import { useEffect, useState } from 'react'

export default function CaseModal({ caseData, onClose }) {
  const [lbSrc, setLbSrc] = useState(null)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (lbSrc) setLbSrc(null)
        else onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lbSrc, onClose])

  const c = caseData
  const accent = c.accent || '#22c55e'

  return (
    <>
      {/* Lightbox */}
      {lbSrc && (
        <div
          onClick={() => setLbSrc(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 300,
            background: 'rgba(0,0,0,0.95)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <button
            onClick={() => setLbSrc(null)}
            style={{
              position: 'absolute', top: 20, right: 24,
              background: 'none', border: 'none', color: '#fff',
              fontSize: 32, cursor: 'pointer', lineHeight: 1, opacity: 0.7,
            }}
          >×</button>
          <img
            src={lbSrc}
            alt=""
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '92vw', maxHeight: '90vh', objectFit: 'contain', borderRadius: 4 }}
          />
        </div>
      )}

      {/* Modal overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, zIndex: 200,
          background: 'rgba(0,0,0,0.7)',
          display: 'flex', justifyContent: 'flex-end',
        }}
      >
        {/* Panel */}
        <div
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          style={{
            width: '100%', maxWidth: 760,
            height: '100vh',
            background: 'var(--bg)',
            borderLeft: '1px solid var(--border)',
            overflowY: 'auto',
            position: 'relative',
          }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Fechar"
            style={{
              position: 'sticky', top: 0, float: 'right',
              zIndex: 10, background: 'var(--bg)',
              border: 'none', color: 'var(--muted)',
              fontSize: 24, cursor: 'pointer', padding: '16px 20px',
              lineHeight: 1,
            }}
          >×</button>

          <div style={{ padding: '0 40px 0 40px', clear: 'both' }}>

            {/* ── HEADER ── */}
            <div style={{
              paddingTop: 40, paddingBottom: 40,
              borderTop: `3px solid ${accent}`,
              marginBottom: 0,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 28 }}>
                {c.logo && (
                  <img
                    src={c.logo}
                    alt={c.name}
                    style={{
                      height: c.logoRound ? 56 : 48,
                      width: c.logoRound ? 56 : 'auto',
                      maxWidth: 120,
                      objectFit: 'contain',
                      borderRadius: c.logoRound ? '50%' : 0,
                    }}
                    onError={(e) => { e.target.style.display = 'none' }}
                  />
                )}
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--subtle)', letterSpacing: '0.1em', marginBottom: 4 }}>
                    {c.num}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', color: accent }}>
                    {c.name}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
                    {c.segment || c.tag}
                  </div>
                </div>
              </div>

              <h2 style={{
                fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 900,
                letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 8,
              }}>
                {c.headline}
              </h2>
              {c.headlineSub && (
                <p style={{ fontSize: 14, color: 'var(--muted)' }}>{c.headlineSub}</p>
              )}
            </div>

            {/* ── METRICS ── */}
            {c.metrics?.length > 0 && (
              <div style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${Math.min(c.metrics.length, 4)}, 1fr)`,
                gap: 1,
                background: 'var(--border)',
                marginBottom: 48,
                border: '1px solid var(--border)',
                borderRadius: 8,
                overflow: 'hidden',
              }}>
                {c.metrics.map((m, i) => (
                  <div key={i} style={{
                    background: 'var(--card)',
                    padding: '24px 20px',
                  }}>
                    <div style={{
                      fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 900,
                      letterSpacing: '-0.03em', lineHeight: 1,
                      color: i === 0 ? accent : 'var(--text)',
                      marginBottom: 8,
                    }}>
                      {m.num}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.3 }}>
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ── STORY ── */}
            {c.story?.length > 0 && (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 24,
                marginBottom: 48,
              }}>
                {c.story.map((s, i) => (
                  <div key={i} style={{
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    padding: '28px 24px',
                  }}>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', color: 'var(--muted)', textTransform: 'uppercase', marginBottom: 10 }}>
                      {s.step}
                    </div>
                    <h3 style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-0.01em', marginBottom: 10 }}>
                      {s.title}
                    </h3>
                    <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.65 }}>
                      {s.text}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* ── EXPO PHOTOS ── */}
            {c.expoPhotos?.length > 0 && (
              <div style={{ marginBottom: 48 }}>
                {c.sectionLabels?.expo && (
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', color: 'var(--muted)', textTransform: 'uppercase', marginBottom: 16 }}>
                    {c.sectionLabels.expo}
                  </div>
                )}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${Math.min(c.expoPhotos.length, 3)}, 1fr)`,
                  gap: 4,
                }}>
                  {c.expoPhotos.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      onClick={() => setLbSrc(src)}
                      style={{
                        width: '100%', aspectRatio: '4/3',
                        objectFit: 'cover', borderRadius: 6,
                        cursor: 'pointer', transition: 'opacity 0.2s',
                      }}
                      onMouseEnter={e => e.target.style.opacity = '0.85'}
                      onMouseLeave={e => e.target.style.opacity = '1'}
                      onError={(e) => { e.target.parentElement.style.display = 'none' }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* ── RESULTS IMAGE ── */}
            {c.resultsImage && (
              <div style={{ marginBottom: 48 }}>
                {c.sectionLabels?.results && (
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', color: 'var(--muted)', textTransform: 'uppercase', marginBottom: 16 }}>
                    {c.sectionLabels.results}
                  </div>
                )}
                <img
                  src={c.resultsImage}
                  alt={c.resultsLabel || 'Meta Ads Manager'}
                  onClick={() => setLbSrc(c.resultsImage)}
                  style={{
                    width: '100%', borderRadius: 8,
                    cursor: 'pointer', border: '1px solid var(--border)',
                    transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={e => e.target.style.opacity = '0.85'}
                  onMouseLeave={e => e.target.style.opacity = '1'}
                  onError={(e) => { e.target.parentElement.style.display = 'none' }}
                />
                {c.resultsLabel && (
                  <div style={{ fontSize: 11, color: 'var(--subtle)', marginTop: 8 }}>
                    {c.resultsLabel}
                  </div>
                )}
              </div>
            )}

            {/* Extra images */}
            {c.extraImages?.length > 0 && (
              <div style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${Math.min(c.extraImages.length, 2)}, 1fr)`,
                gap: 4,
                marginBottom: 48,
              }}>
                {c.extraImages.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    onClick={() => setLbSrc(src)}
                    style={{
                      width: '100%', aspectRatio: '16/10',
                      objectFit: 'cover', borderRadius: 6,
                      cursor: 'pointer', transition: 'opacity 0.2s',
                    }}
                    onMouseEnter={e => e.target.style.opacity = '0.85'}
                    onMouseLeave={e => e.target.style.opacity = '1'}
                    onError={(e) => { e.target.parentElement.style.display = 'none' }}
                  />
                ))}
              </div>
            )}

            {/* ── VIMEO ── */}
            {c.vimeoId && (
              <div style={{ marginBottom: 48 }}>
                {c.sectionLabels?.video && (
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', color: 'var(--muted)', textTransform: 'uppercase', marginBottom: 16 }}>
                    {c.sectionLabels.video}
                  </div>
                )}
                <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)' }}>
                  <iframe
                    src={`https://player.vimeo.com/video/${c.vimeoId}?color=${c.vimeoColor || 'FFFFFF'}&title=0&byline=0&portrait=0`}
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                    allowFullScreen
                    allow="autoplay; fullscreen; picture-in-picture"
                    title={`${c.name} — vídeo`}
                  />
                </div>
              </div>
            )}

            {/* ── TESTIMONIAL ── */}
            {c.testimonial && (
              <div style={{
                display: 'flex', gap: 20, alignItems: 'flex-start',
                background: 'var(--card)', border: '1px solid var(--border)',
                borderRadius: 8, padding: '28px 24px',
                marginBottom: 48,
              }}>
                {c.testimonial.photo ? (
                  <img
                    src={c.testimonial.photo}
                    alt={c.testimonial.author}
                    style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
                    onError={(e) => { e.target.style.display = 'none' }}
                  />
                ) : (
                  <div style={{
                    width: 52, height: 52, borderRadius: '50%', flexShrink: 0,
                    background: accent + '22',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 20, fontWeight: 700, color: accent,
                  }}>
                    {c.testimonial.author?.[0] || '?'}
                  </div>
                )}
                <div>
                  <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.6, marginBottom: 12, fontStyle: 'italic' }}>
                    "{c.testimonial.quote}"
                  </p>
                  <p style={{ fontSize: 13, color: 'var(--muted)' }}>
                    <strong style={{ color: 'var(--text)' }}>{c.testimonial.author}</strong>
                    {c.testimonial.role && ` · ${c.testimonial.role}`}
                  </p>
                </div>
              </div>
            )}

            {/* ── GALLERY ── */}
            {c.gallery?.length > 0 && (
              <div style={{ marginBottom: 48 }}>
                {c.sectionLabels?.gallery && (
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', color: 'var(--muted)', textTransform: 'uppercase', marginBottom: 16 }}>
                    {c.sectionLabels.gallery}
                  </div>
                )}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 4,
                }}>
                  {c.gallery.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      onClick={() => setLbSrc(src)}
                      style={{
                        width: '100%', aspectRatio: '1',
                        objectFit: 'cover', borderRadius: 4,
                        cursor: 'pointer', transition: 'opacity 0.2s',
                      }}
                      onMouseEnter={e => e.target.style.opacity = '0.8'}
                      onMouseLeave={e => e.target.style.opacity = '1'}
                      onError={(e) => { e.target.closest && e.target.parentElement?.remove() }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Bottom CTA */}
            <div style={{
              borderTop: '1px solid var(--border)',
              paddingTop: 32, paddingBottom: 64,
              textAlign: 'center',
            }}>
              <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 20 }}>
                Quer resultados assim para o seu negócio?
              </p>
              <a
                href="mailto:pe.ruckert@gmail.com?subject=Proposta%20%C2%B7%20Meta%20Ads"
                style={{
                  background: '#fff', color: '#000',
                  padding: '12px 28px', borderRadius: 6,
                  fontSize: 13, fontWeight: 700,
                  textDecoration: 'none', display: 'inline-block',
                }}
              >
                Trabalhar juntos
              </a>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}
