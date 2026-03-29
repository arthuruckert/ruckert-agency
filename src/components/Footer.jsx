export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '32px',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 16,
      }}>
        <div>
          <span style={{ fontWeight: 800, fontSize: 13, letterSpacing: '0.02em', fontFamily: "'Syne', sans-serif" }}>RÜCKERT</span>
          <span style={{ fontWeight: 300, fontSize: 11, letterSpacing: '0.15em', color: 'var(--muted)', marginLeft: 8, textTransform: 'uppercase' }}>
            D2C Performance
          </span>
        </div>
        <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
          <a href="https://instagram.com/ruckert_" target="_blank" rel="noopener noreferrer"
            style={{ fontSize: 12, color: 'var(--muted)', textDecoration: 'none' }}>
            @ruckert_
          </a>
          <a href="https://linkedin.com/in/ruckert" target="_blank" rel="noopener noreferrer"
            style={{ fontSize: 12, color: 'var(--muted)', textDecoration: 'none' }}>
            LinkedIn
          </a>
          <span style={{ fontSize: 12, color: 'var(--subtle)' }}>
            © {new Date().getFullYear()} Rückert D2C Performance
          </span>
        </div>
      </div>
    </footer>
  )
}
