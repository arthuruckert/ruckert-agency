const logos = [
  { src: '/assets/img/ks_logo.png', name: 'KS Metais' },
  { src: '/assets/img/image-10-1.png', name: 'Pick My Brain' },
  { src: '/assets/img/image-15-1.png', name: 'MOSSY' },
  { src: '/assets/img/image-19-1.png', name: 'Traffic Raptors' },
  { src: '/assets/img/image-21-1.png', name: 'Rotoplast' },
  { src: '/assets/img/image-5-1.png', name: 'Casa Tropical' },
  { src: '/assets/img/bloom_2000_image-1-1.png', name: 'Bloom → Loum' },
  { src: '/assets/img/negaozin.jpg', name: 'Negãozin', round: true },
  { src: '/assets/img/logos/minas-brasil.png', name: 'Drogaria Minas-Brasil' },
  { src: '/assets/img/logos/neon-custom.png', name: 'Neon Custom' },
  { src: '/assets/img/logos/fluvimar.png', name: 'Fluvimar' },
  { src: '/assets/img/logos/orthoderme.png', name: 'OrthoDerme' },
  { src: '/assets/img/logos/biominas.png', name: 'Laboratório Biominas' },
  { src: '/assets/img/logos/quemfornece.png', name: 'QuemFornece' },
  { src: '/assets/img/logos/satin-naturel.png', name: 'Satin Naturel' },
  { src: '/assets/img/logos/interbrax.png', name: 'Interbrax' },
  { src: '/assets/img/logos/rhla.png', name: 'RHLA Construtora' },
  { src: '/assets/img/logos/asianbrax.png', name: 'Asianbrax' },
  { src: '/assets/img/logos/impresilk.png', name: 'Impresilk' },
  { src: '/assets/img/logos/uneworld.png', name: 'Une World Viagens' },
  { src: '/assets/img/logos/souprev.png', name: 'Souprev' },
  { src: '/assets/img/logos/cris-rabaioli.png', name: 'Cris Rabaioli' },
]

export default function LogoBar() {
  return (
    <section style={{
      padding: '64px 32px',
      borderTop: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <p style={{
          fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
          color: 'var(--subtle)', textAlign: 'center', marginBottom: 40,
        }}>
          Marcas que confiaram no trabalho
        </p>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: 10,
        }}>
          {logos.map((l, i) => (
            <div
              key={i}
              className="logo-card"
              style={{
                width: 148,
                height: 68,
                borderRadius: 10,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                cursor: 'default',
              }}
            >
              <img
                src={l.src}
                alt={l.name}
                className="logo-img"
                style={{
                  width: l.round ? 40 : '68%',
                  height: l.round ? 40 : '68%',
                  objectFit: l.round ? 'cover' : 'contain',
                  borderRadius: l.round ? '50%' : 0,
                }}
                onError={e => { e.target.parentElement.style.display = 'none' }}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .logo-card {
          transition: all 0.3s ease;
        }
        .logo-card .logo-img {
          filter: grayscale(1) brightness(0.7);
          opacity: 0.6;
          transition: all 0.3s ease;
        }
        .logo-card:hover {
          border-color: rgba(255,255,255,0.15) !important;
          transform: translateY(-2px);
          background: rgba(255,255,255,0.08) !important;
        }
        .logo-card:hover .logo-img {
          filter: grayscale(0) brightness(1);
          opacity: 1;
        }
      `}</style>
    </section>
  )
}
