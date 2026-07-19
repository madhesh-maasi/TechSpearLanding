import { useState } from 'react'
import GlassPanel from '../components/GlassPanel'
import CTAButton from '../components/CTAButton'
import { CAREERS } from '../data/siteData'

function JobCard({ job }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <GlassPanel hover3d style={{ padding: 28 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 4 }}>{job.title}</h3>
          <div style={{ display: 'flex', gap: 12, fontSize: '0.8rem', color: 'var(--color-text-tertiary)' }}>
            <span>{job.location}</span>
            <span>·</span>
            <span>{job.type}</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
        {job.skills.map((skill) => (
          <span
            key={skill}
            style={{
              padding: '4px 12px',
              fontSize: '0.75rem',
              borderRadius: 100,
              background: 'rgba(139, 92, 246, 0.12)',
              border: '1px solid rgba(139, 92, 246, 0.2)',
              color: 'var(--color-accent-violet)',
            }}
          >
            {skill}
          </span>
        ))}
      </div>

      {expanded && (
        <div style={{ marginBottom: 16 }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>{job.desc}</p>
        </div>
      )}

      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <CTAButton onClick={() => setExpanded(!expanded)} variant="ghost" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
          {expanded ? 'Less Details' : 'More Details'}
        </CTAButton>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-accent-mint)', cursor: 'pointer', fontWeight: 500 }} onClick={() => window.location.href = '/contact'}>
          Apply Now →
        </span>
      </div>
    </GlassPanel>
  )
}

export default function Careers() {
  return (
    <main>
      <div style={{ paddingTop: 'calc(var(--nav-height) + 80px)' }} className="section-padding">
        <div className="page-container">
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Careers</div>
            <h1 className="section-title">Join <span className="text-gradient">TechSpear</span></h1>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Work with leading startups and enterprises on challenging technical problems. Remote-first, competitive compensation, and real growth.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 700, margin: '0 auto' }}>
            {CAREERS.map((job) => (
              <JobCard key={job.title} job={job} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Don't see a role that fits?{' '}
              <span style={{ color: 'var(--color-accent-mint)', cursor: 'pointer' }}>Send us your resume</span>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
