import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'

const PIX_KEY = 'f6f39710-de0b-4744-b69b-833b933a2540'
const PIX_HOLDER = 'Pedro Arthur Padilha Ruckert'

export default function PixModal({ plan, onClose }) {
  const [copied, setCopied] = useState(null)

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  // Simple PIX payload (chave aleatória)
  const pixPayload = PIX_KEY

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 10000,
        background: 'rgba(5,5,8,0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 24,
        animation: 'pixModalIn 0.3s ease',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: 20,
          padding: '40px 32px',
          maxWidth: 420,
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          position: 'relative',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: 16, right: 16,
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#fff', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'background 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M18 6L6 18" /><path d="M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            display: 'inline-block',
            fontSize: 10, fontWeight: 700, letterSpacing: '0.15em',
            textTransform: 'uppercase', color: 'var(--muted)',
            border: '1px solid var(--border)',
            borderRadius: 100, padding: '6px 18px',
            marginBottom: 16,
          }}>
            Pagamento via PIX
          </div>
          <div style={{
            fontSize: 20, fontWeight: 800,
            fontFamily: "'Syne', sans-serif",
            letterSpacing: '-0.02em',
            color: 'var(--text)',
            marginBottom: 8,
          }}>
            {plan.name}
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 4 }}>
            <span style={{
              fontSize: 42, fontWeight: 900,
              letterSpacing: '-0.03em',
              color: 'var(--accent)',
              fontFamily: "'JetBrains Mono', monospace",
              lineHeight: 1,
            }}>
              {plan.price}
            </span>
            <span style={{ fontSize: 15, color: 'var(--muted)', fontWeight: 500 }}>
              {plan.period}
            </span>
          </div>
        </div>

        {/* QR Code */}
        <div style={{
          display: 'flex', justifyContent: 'center', marginBottom: 16,
        }}>
          <div style={{
            background: '#fff',
            borderRadius: 16,
            padding: 20,
            display: 'inline-flex',
          }}>
            <QRCodeSVG
              value={pixPayload}
              size={200}
              level="M"
              includeMargin={false}
            />
          </div>
        </div>

        <p style={{
          textAlign: 'center', fontSize: 13,
          color: 'var(--muted)', marginBottom: 24,
        }}>
          Escaneie com o app do seu banco
        </p>

        {/* Divider */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          marginBottom: 20,
        }}>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          <span style={{
            fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'var(--muted)', fontWeight: 600, whiteSpace: 'nowrap',
          }}>
            ou copie a chave
          </span>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        </div>

        {/* PIX Key info */}
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          padding: '16px 20px',
          marginBottom: 12,
        }}>
          <div style={{
            fontSize: 9, fontWeight: 700, letterSpacing: '0.12em',
            textTransform: 'uppercase', color: 'var(--muted)',
            marginBottom: 8,
          }}>
            Chave aleatória · {PIX_HOLDER}
          </div>
          <div style={{
            fontSize: 14, fontWeight: 600,
            color: 'var(--text)',
            fontFamily: "'JetBrains Mono', monospace",
            letterSpacing: '-0.01em',
            wordBreak: 'break-all',
          }}>
            {PIX_KEY}
          </div>
        </div>

        {/* Copy Key Button */}
        <button
          onClick={() => copyToClipboard(PIX_KEY, 'key')}
          style={{
            width: '100%',
            padding: '14px 24px',
            borderRadius: 10,
            fontSize: 14, fontWeight: 700,
            color: copied === 'key' ? '#000' : 'var(--text)',
            background: copied === 'key' ? 'var(--accent)' : 'rgba(255,255,255,0.05)',
            border: copied === 'key' ? '1px solid var(--accent)' : '1px solid var(--border)',
            cursor: 'pointer',
            transition: 'all 0.2s',
            marginBottom: 20,
          }}
          onMouseEnter={e => { if (copied !== 'key') e.currentTarget.style.background = 'rgba(255,255,255,0.08)' }}
          onMouseLeave={e => { if (copied !== 'key') e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
        >
          {copied === 'key' ? 'Copiado!' : 'Copiar chave'}
        </button>

        {/* Divider 2 */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          marginBottom: 20,
        }}>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          <span style={{
            fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'var(--muted)', fontWeight: 600, whiteSpace: 'nowrap',
          }}>
            ou copie o código completo
          </span>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        </div>

        {/* Copy Full Code Button */}
        <button
          onClick={() => copyToClipboard(pixPayload, 'full')}
          style={{
            width: '100%',
            padding: '14px 24px',
            borderRadius: 10,
            fontSize: 14, fontWeight: 700,
            color: copied === 'full' ? '#000' : 'var(--text)',
            background: copied === 'full' ? 'var(--accent)' : 'rgba(255,255,255,0.05)',
            border: copied === 'full' ? '1px solid var(--accent)' : '1px solid var(--border)',
            cursor: 'pointer',
            transition: 'all 0.2s',
            marginBottom: 24,
          }}
          onMouseEnter={e => { if (copied !== 'full') e.currentTarget.style.background = 'rgba(255,255,255,0.08)' }}
          onMouseLeave={e => { if (copied !== 'full') e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
        >
          {copied === 'full' ? 'Copiado!' : 'Copiar código PIX completo'}
        </button>

        {/* Footer note */}
        <p style={{
          textAlign: 'center', fontSize: 13,
          color: 'var(--muted)', lineHeight: 1.5,
        }}>
          Após o pagamento, envie o comprovante no WhatsApp para confirmar o início. 🤝
        </p>
      </div>

      <style>{`
        @keyframes pixModalIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  )
}
