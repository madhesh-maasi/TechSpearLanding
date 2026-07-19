import ConsultationForm from '../components/ConsultationForm'
import GlassPanel from '../components/GlassPanel'

export default function Contact() {
  return (
    <main>
      <div style={{ paddingTop: 'calc(var(--nav-height) + 80px)' }} className="section-padding">
        <div className="page-container">
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Contact</div>
            <h1 className="section-title">Let's <span className="text-gradient">Build Together</span></h1>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Ready to scale your engineering team? Reach out and we'll respond within 24 hours.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'start' }}>
            <ConsultationForm />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <GlassPanel style={{ padding: 28 }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 16 }}>Contact Information</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-tertiary)' }}>Email</span>
                    <p style={{ fontSize: '0.95rem', marginTop: 4 }}>info@techspear.com</p>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-tertiary)' }}>Phone</span>
                    <p style={{ fontSize: '0.95rem', marginTop: 4 }}>+1 (512) 555-0142</p>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-tertiary)' }}>Address</span>
                    <p style={{ fontSize: '0.95rem', marginTop: 4 }}>Austin, TX 78701</p>
                  </div>
                </div>
              </GlassPanel>

              <GlassPanel style={{ padding: 28, height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                <div style={{
                  width: '100%', height: '100%', borderRadius: 8,
                  background: `
                    linear-gradient(135deg, rgba(74,222,128,0.05) 0%, rgba(34,211,238,0.05) 100%),
                    repeating-linear-gradient(
                      45deg,
                      rgba(255,255,255,0.02) 0px,
                      rgba(255,255,255,0.02) 20px,
                      rgba(255,255,255,0) 20px,
                      rgba(255,255,255,0) 40px
                    )
                  `,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexDirection: 'column', gap: 12,
                  border: '1px solid rgba(255,255,255,0.06)',
                }}>
                  <span style={{ fontSize: '2rem' }}>📍</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Austin, TX — Serving clients worldwide</span>
                </div>
              </GlassPanel>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
