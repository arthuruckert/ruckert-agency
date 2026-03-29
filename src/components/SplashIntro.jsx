import { useState, useEffect } from 'react'

export default function SplashIntro({ onComplete }) {
  const [phase, setPhase] = useState('enter') // enter → hold → exit

  useEffect(() => {
    // Phase 1: enter animation plays via CSS (0.8s)
    const holdTimer = setTimeout(() => setPhase('hold'), 800)
    // Phase 2: start exit after hold
    const exitTimer = setTimeout(() => setPhase('exit'), 1800)
    // Phase 3: remove from DOM
    const doneTimer = setTimeout(() => onComplete(), 2500)

    return () => {
      clearTimeout(holdTimer)
      clearTimeout(exitTimer)
      clearTimeout(doneTimer)
    }
  }, [onComplete])

  return (
    <>
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#0a0a0a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: 16,
        opacity: phase === 'exit' ? 0 : 1,
        transition: 'opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1)',
        pointerEvents: phase === 'exit' ? 'none' : 'auto',
      }}>
        {/* Accent line top */}
        <div className="splash-line" style={{
          width: phase === 'enter' ? 0 : 60,
          height: 3,
          background: 'var(--accent)',
          borderRadius: 100,
          transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
          marginBottom: 20,
        }} />

        {/* Logo text */}
        <div style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: 12,
          overflow: 'hidden',
        }}>
          <span className="splash-logo" style={{
            fontSize: 'clamp(28px, 5vw, 42px)',
            fontWeight: 900,
            letterSpacing: '-0.02em',
            color: '#fff',
            fontFamily: "'Syne', sans-serif",
            transform: phase === 'enter' ? 'translateY(100%)' : 'translateY(0)',
            opacity: phase === 'enter' ? 0 : 1,
            transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.6s ease',
            display: 'inline-block',
          }}>
            RÜCKERT
          </span>
          <span style={{
            fontSize: 'clamp(11px, 1.5vw, 14px)',
            fontWeight: 300,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            transform: phase === 'enter' ? 'translateY(100%)' : 'translateY(0)',
            opacity: phase === 'enter' ? 0 : 1,
            transition: 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1) 0.1s, opacity 0.7s ease 0.1s',
            display: 'inline-block',
          }}>
            D2C Performance
          </span>
        </div>

        {/* Subtle tagline */}
        <p style={{
          fontSize: 13,
          color: 'var(--subtle)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          transform: phase === 'enter' ? 'translateY(20px)' : 'translateY(0)',
          opacity: phase === 'enter' ? 0 : (phase === 'hold' ? 0.6 : 0),
          transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1) 0.3s, opacity 0.5s ease 0.3s',
        }}>
          Lead Generation · Meta Ads
        </p>
      </div>
    </>
  )
}
