import GlassPanel from '../components/GlassPanel'
import ParticleNetwork from '../components/ParticleNetwork'

const VALUES = [
  {
    title: 'Who We Are',
    desc: 'TechSpear is a technology talent partner that helps companies build dedicated development teams with confidence. Founded by engineers, we understand what it takes to find and retain exceptional technical talent.',
  },
  {
    title: 'What We Do',
    desc: 'We source, vet, and manage world-class engineering talent across every major discipline — frontend, backend, mobile, DevOps, AI/ML, cybersecurity, and more. Our rigorous screening process ensures you get developers who are not just skilled, but also culturally aligned with your team.',
  },
  {
    title: 'Why Choose Us',
    desc: 'Unlike traditional staffing agencies, we invest in long-term partnerships. We handle HR, payroll, compliance, and retention so you can focus on product development. Our developers stay with clients 3x longer than industry average.',
  },
  {
    title: 'Our Process',
    desc: 'Every engagement begins with a deep discovery phase to understand your technical needs, team culture, and business goals. We then match you with pre-vetted talent and support the team through onboarding and beyond.',
  },
  {
    title: 'Global Reach',
    desc: 'With talent pools across North America, Europe, and Asia, we provide timezone-aligned teams that integrate seamlessly with your existing workflows. Our remote-first approach means you get the best talent, regardless of location.',
  },
  {
    title: 'Quality Guarantee',
    desc: 'We stand behind every placement with a risk-free trial period. If a developer isn\'t the right fit, we replace them quickly — no questions asked. Our rigorous vetting includes technical assessments, soft skills evaluation, and reference checks.',
  },
]

export default function About() {
  return (
    <main style={{ position: 'relative' }}>
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, opacity: 0.4 }}>
        <ParticleNetwork />
      </div>

      <div style={{ position: 'relative', zIndex: 1, paddingTop: 'calc(var(--nav-height) + 80px)' }}>
        <div className="page-container">
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>About</div>
            <h1 className="section-title">Building Teams That <span className="text-gradient">Deliver</span></h1>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              We connect ambitious companies with exceptional engineering talent — backed by a process that works.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
            {VALUES.map((v, i) => (
              <GlassPanel key={v.title} delay={i * 0.08} hover3d style={{ padding: 32 }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 12 }}>{v.title}</h3>
                <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7, fontSize: '0.9rem' }}>{v.desc}</p>
              </GlassPanel>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
