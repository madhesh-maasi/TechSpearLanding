import { Link } from 'react-router-dom'
import { NAV_LINKS } from '../data/siteData'

export default function Footer() {
  return (
    <footer style={{ position: 'relative', zIndex: 1, borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: 'auto' }}>
      <div className="page-container" style={{ paddingTop: 60, paddingBottom: 40 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 48 }}>
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 800, fontSize: '1.3rem', letterSpacing: '-0.03em', marginBottom: 16 }}>
              <span style={{ background: 'var(--gradient-accent)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Tech</span>
              <span>Spear</span>
            </Link>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, maxWidth: 320 }}>
              Build a Reliable Development Team with Confidence. We connect you with pre-vetted engineering talent across every discipline.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-secondary)', marginBottom: 20 }}>Pages</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {NAV_LINKS.map((link) => (
                <Link key={link.path} to={link.path} style={{ fontSize: '0.9rem', color: 'var(--color-text-tertiary)', transition: 'color 0.2s' }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-secondary)', marginBottom: 20 }}>Services</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['Web Development', 'Mobile Development', 'UI/UX Design', 'Cloud & DevOps', 'AI & ML', 'Legacy Modernization'].map((s) => (
                <span key={s} style={{ fontSize: '0.9rem', color: 'var(--color-text-tertiary)', cursor: 'default' }}>{s}</span>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-secondary)', marginBottom: 20 }}>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.9rem', color: 'var(--color-text-tertiary)' }}>
              <span>info@techspear.com</span>
              <span>+1 (512) 555-0142</span>
              <span>Austin, TX</span>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--color-text-tertiary)' }}>
            &copy; {new Date().getFullYear()} TechSpear. All rights reserved.
          </span>
          <div style={{ display: 'flex', gap: 24 }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-tertiary)', cursor: 'pointer' }}>Privacy Policy</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-tertiary)', cursor: 'pointer' }}>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
