import { useState } from 'react'
import GlassPanel from '../components/GlassPanel'
import PortfolioFilter from '../components/PortfolioFilter'
import ConsultationForm from '../components/ConsultationForm'
import { SERVICES } from '../data/siteData'

function ServiceCard({ service }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <GlassPanel hover3d style={{ padding: 32, cursor: 'pointer' }} onClick={() => setExpanded(!expanded)}>
      <div style={{ fontSize: '2rem', marginBottom: 16 }}>{service.icon}</div>
      <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: 12 }}>{service.title}</h3>
      <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7, fontSize: '0.9rem' }}>{service.desc}</p>
    </GlassPanel>
  )
}

export default function Service() {
  return (
    <main>
      <div style={{ paddingTop: 'calc(var(--nav-height) + 80px)' }} className="section-padding">
        <div className="page-container">
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Our Expertise</div>
            <h1 className="section-title">Full-Spectrum <span className="text-gradient">Development</span></h1>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              From web and mobile to AI and cloud infrastructure — we have the talent to execute.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
            {SERVICES.map((s) => (
              <ServiceCard key={s.title} service={s} />
            ))}
          </div>
        </div>
      </div>

      <section className="section-padding">
        <div className="page-container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Portfolio</div>
            <h2 className="section-title">Work We\'re <span className="text-gradient">Proud Of</span></h2>
          </div>
          <PortfolioFilter />
        </div>
      </section>

      <section className="section-padding">
        <div className="page-container" style={{ maxWidth: 560, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <h2 className="section-title">Need a Different Skill?</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              We cover the full technology spectrum. Tell us what you need.
            </p>
          </div>
          <ConsultationForm />
        </div>
      </section>
    </main>
  )
}
