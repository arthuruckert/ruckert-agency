import { useState, useRef, useCallback } from 'react'

export default function AmbientSound() {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef(null)

  const start = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.play()
      setPlaying(true)
      return
    }

    const audio = new Audio('/assets/audio/lofi-bg.m4a')
    audio.volume = 0.15
    audio.loop = true
    audio.play()

    audioRef.current = audio
    setPlaying(true)
  }, [])

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
    }
    setPlaying(false)
  }, [])

  return (
    <button
      onClick={playing ? stop : start}
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 90,
        width: 44,
        height: 44,
        borderRadius: '50%',
        border: '1px solid rgba(255,255,255,0.08)',
        background: playing ? 'rgba(34,197,94,0.1)' : 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(12px)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.3s ease',
        opacity: 0.7,
      }}
      onMouseEnter={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)' }}
      onMouseLeave={e => { e.currentTarget.style.opacity = '0.7'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}
      title={playing ? 'Pausar música' : 'Tocar música'}
      aria-label={playing ? 'Pausar música' : 'Tocar música'}
    >
      {playing ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      )}

      {playing && (
        <span style={{
          position: 'absolute',
          inset: -4,
          borderRadius: '50%',
          border: '1px solid #22c55e',
          opacity: 0.3,
          animation: 'pulse-ring 2s ease-out infinite',
        }} />
      )}

      <style>{`
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.3; }
          100% { transform: scale(1.4); opacity: 0; }
        }
      `}</style>
    </button>
  )
}
