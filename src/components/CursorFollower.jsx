import { useState, useEffect, useRef } from 'react'

export default function CursorFollower() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [visible, setVisible] = useState(false)
  const rafRef = useRef(null)
  const targetRef = useRef({ x: -100, y: -100 })
  const currentRef = useRef({ x: -100, y: -100 })

  useEffect(() => {
    const onMove = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
      if (!visible) setVisible(true)
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    const animate = () => {
      const lerp = 0.12
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * lerp
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * lerp
      setPos({ x: currentRef.current.x, y: currentRef.current.y })
      rafRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      cancelAnimationFrame(rafRef.current)
    }
  }, [visible])

  return (
    <>
      {/* Outer ring — slow follow */}
      <div
        style={{
          position: 'fixed',
          left: pos.x,
          top: pos.y,
          width: 32,
          height: 32,
          borderRadius: '50%',
          border: '1px solid rgba(34,197,94,0.35)',
          pointerEvents: 'none',
          zIndex: 9997,
          transform: 'translate(-50%, -50%)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.3s ease',
          boxShadow: '0 0 15px rgba(34,197,94,0.08)',
          mixBlendMode: 'screen',
        }}
      />
      {/* Inner dot — glowing core */}
      <div
        style={{
          position: 'fixed',
          left: pos.x,
          top: pos.y,
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: 'rgba(34,197,94,0.6)',
          pointerEvents: 'none',
          zIndex: 9997,
          transform: 'translate(-50%, -50%)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.3s ease',
          boxShadow: '0 0 10px rgba(34,197,94,0.4), 0 0 20px rgba(34,197,94,0.1)',
        }}
      />
    </>
  )
}
