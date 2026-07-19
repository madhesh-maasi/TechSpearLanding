import { useRef, useEffect, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TECH_SHOWCASE } from '../data/techShowcase'
import TechBackground from '../components/TechBackground'
import ProgressIndicator from '../components/ProgressIndicator'

gsap.registerPlugin(ScrollTrigger)

function HeroSection() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.tech-hero-line', { opacity: 0, y: 60, filter: 'blur(10px)' }, {
        opacity: 1, y: 0, filter: 'blur(0px)',
        duration: 1.2, stagger: 0.2, ease: 'power4.out', delay: 0.3,
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        position: 'relative',
        zIndex: 1,
        paddingTop: 'var(--nav-height)',
      }}
    >
      <div className="tech-hero-line" style={{ padding: '8px 20px', borderRadius: 100, background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.15)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent-mint)', marginBottom: 32 }}>
        Technology Ecosystem
      </div>
      <h1 className="tech-hero-line" style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)', fontWeight: 300, letterSpacing: '-0.04em', lineHeight: 1.1, marginBottom: 16 }}>
        Our{' '}
        <span style={{ fontWeight: 800, background: 'var(--gradient-accent)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Technology
        </span>
      </h1>
      <h1 className="tech-hero-line" style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)', fontWeight: 300, letterSpacing: '-0.04em', lineHeight: 1.1, marginBottom: 24 }}>
        Stack & <span style={{ fontWeight: 800, background: 'var(--gradient-accent)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Expertise</span>
      </h1>
      <p className="tech-hero-line" style={{ fontSize: 'clamp(1rem, 1.3vw, 1.15rem)', color: 'var(--color-text-secondary)', maxWidth: 560, lineHeight: 1.7 }}>
        Scroll through our technology ecosystem. Each capability is backed by real project experience and deep expertise.
      </p>
      <div className="tech-hero-line" style={{ marginTop: 48, animation: 'bounce 2s infinite' }}>
        <svg width="24" height="40" viewBox="0 0 24 40" fill="none" style={{ opacity: 0.4 }}>
          <rect x="1" y="1" width="22" height="38" rx="11" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="14" r="3" fill="var(--color-accent-mint)">
            <animate attributeName="cy" values="14;26;14" dur="1.5s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
    </section>
  )
}

function FeaturePill({ text }) {
  return (
    <span style={{
      display: 'inline-block',
      padding: '5px 14px',
      fontSize: '0.75rem',
      fontWeight: 500,
      borderRadius: 100,
      background: 'rgba(74,222,128,0.08)',
      border: '1px solid rgba(74,222,128,0.12)',
      color: 'var(--color-accent-mint)',
      whiteSpace: 'nowrap',
    }}>
      {text}
    </span>
  )
}

function RelatedTech({ name, color }) {
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '4px 12px',
      fontSize: '0.75rem',
      fontWeight: 500,
      borderRadius: 100,
      background: 'rgba(255,255,255,0.04)',
      border: '1px solid rgba(255,255,255,0.06)',
      color: 'var(--color-text-secondary)',
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: color, flexShrink: 0 }} />
      {name}
    </span>
  )
}

function CardContent({ tech, nameRef, taglineRef, descRef, featuresRef, examplesRef, relatedRef, ctaRef }) {
  return (
    <div className="glass-card" style={{ padding: 36, position: 'relative' }}>
      <div ref={nameRef}>
        <span style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', color: tech.color, marginBottom: 8, display: 'block' }}>
          Technology
        </span>
        <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.4rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: 8 }}>
          {tech.icon} {tech.name}
        </h2>
      </div>

      <p ref={taglineRef} style={{ fontSize: '0.95rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: 20, fontStyle: 'italic' }}>
        {tech.tagline}
      </p>

      <p ref={descRef} style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: 24 }}>
        {tech.description}
      </p>

      <div ref={featuresRef} style={{ marginBottom: 20 }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-tertiary)', marginBottom: 10, display: 'block' }}>
          Key Capabilities
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {tech.keyFeatures.map((f) => (
            <FeaturePill key={f} text={f} />
          ))}
        </div>
      </div>

      <div ref={examplesRef} style={{ marginBottom: 20 }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-tertiary)', marginBottom: 10, display: 'block' }}>
          Project Examples
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {tech.projectExamples.map((ex) => (
            <span key={ex} style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', padding: '3px 0' }}>
              → {ex}
            </span>
          ))}
        </div>
      </div>

      <div ref={relatedRef} style={{ marginBottom: 20 }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-tertiary)', marginBottom: 10, display: 'block' }}>
          Related Technologies
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {tech.relatedTechs.map((r) => {
            const rel = TECH_SHOWCASE.find((t) => t.name === r)
            return <RelatedTech key={r} name={r} color={rel ? rel.color : '#666'} />
          })}
        </div>
      </div>

      <div ref={ctaRef}>
        <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--color-accent-mint)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6, transition: 'gap 0.2s' }}
          onMouseEnter={(e) => e.currentTarget.style.gap = '10px'}
          onMouseLeave={(e) => e.currentTarget.style.gap = '6px'}
        >
          Learn more about {tech.name} →
        </span>
      </div>
    </div>
  )
}

function VisualContent({ tech }) {
  return (
    <div style={{
      width: '100%',
      aspectRatio: '1',
      maxWidth: 420,
      borderRadius: '50%',
      background: `radial-gradient(circle at 30% 30%, ${tech.color}22, ${tech.color}08, transparent 70%)`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    }}>
      <div style={{
        fontSize: 'clamp(4rem, 8vw, 7rem)',
        filter: 'drop-shadow(0 0 40px rgba(0,0,0,0.3))',
        marginBottom: 16,
      }}>
        {tech.icon}
      </div>
      <div style={{
        padding: '10px 28px',
        borderRadius: 100,
        background: 'var(--glass-bg)',
        backdropFilter: 'blur(16px)',
        border: '1px solid var(--color-glass-border)',
        fontSize: '0.85rem',
        fontWeight: 600,
        color: 'var(--color-text-primary)',
      }}>
        {tech.experienceLevel} Level
      </div>
      <div style={{
        position: 'absolute',
        inset: -20,
        borderRadius: '50%',
        border: `1px solid ${tech.color}15`,
        animation: 'spin 20s linear infinite',
      }} />
      <div style={{
        position: 'absolute',
        inset: -40,
        borderRadius: '50%',
        border: `1px solid ${tech.color}08`,
        animation: 'spin 30s linear infinite reverse',
      }} />
    </div>
  )
}

function TechSection({ tech, index }) {
  const sectionRef = useRef(null)
  const cardRef = useRef(null)
  const visualRef = useRef(null)
  const nameRef = useRef(null)
  const taglineRef = useRef(null)
  const descRef = useRef(null)
  const featuresRef = useRef(null)
  const examplesRef = useRef(null)
  const relatedRef = useRef(null)
  const ctaRef = useRef(null)

  const isLeft = index % 2 === 0

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      const card = cardRef.current
      const visual = visualRef.current

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'top 15%',
          toggleActions: 'play none none reverse',
        },
      })

      tl.fromTo(card, { opacity: 0, x: isLeft ? -80 : 80, filter: 'blur(8px)' }, {
        opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out',
      }, 0)

      tl.fromTo(visual, { opacity: 0, x: isLeft ? 80 : -80, scale: 0.92, filter: 'blur(6px)' }, {
        opacity: 1, x: 0, scale: 1, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out',
      }, 0.1)

      const textElements = [
        nameRef.current, taglineRef.current, descRef.current,
        featuresRef.current, examplesRef.current, relatedRef.current, ctaRef.current,
      ].filter(Boolean)

      tl.fromTo(textElements, { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out',
      }, 0.15)
    }, el)

    return () => ctx.revert()
  }, [index, isLeft])

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1,
        padding: '80px 0',
      }}
    >
      <div className="page-container" style={{ width: '100%' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 48,
          alignItems: 'center',
        }}>
          {isLeft ? (
            <div ref={cardRef}>
              <CardContent tech={tech} nameRef={nameRef} taglineRef={taglineRef} descRef={descRef} featuresRef={featuresRef} examplesRef={examplesRef} relatedRef={relatedRef} ctaRef={ctaRef} />
            </div>
          ) : (
            <div ref={visualRef} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <VisualContent tech={tech} />
            </div>
          )}
          {isLeft ? (
            <div ref={visualRef} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <VisualContent tech={tech} />
            </div>
          ) : (
            <div ref={cardRef}>
              <CardContent tech={tech} nameRef={nameRef} taglineRef={taglineRef} descRef={descRef} featuresRef={featuresRef} examplesRef={examplesRef} relatedRef={relatedRef} ctaRef={ctaRef} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default function Technologies() {
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionsRef = useRef([])

  const setSectionRef = useCallback((el, i) => {
    if (el) sectionsRef.current[i] = el
  }, [])

  useEffect(() => {
    const observers = TECH_SHOWCASE.map((_, i) => {
      const el = sectionsRef.current[i]
      if (!el) return null

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveIndex(i)
          }
        },
        { threshold: 0.4 }
      )
      observer.observe(el)
      return observer
    })

    return () => {
      observers.forEach((obs) => obs && obs.disconnect())
    }
  }, [])

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = `
      @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(8px); }
      }
    `
    document.head.appendChild(style)
    return () => style.remove()
  }, [])

  return (
    <main style={{ position: 'relative' }}>
      <TechBackground />
      <ProgressIndicator active={activeIndex} />

      <HeroSection />

      {TECH_SHOWCASE.map((tech, i) => (
        <div key={tech.id} ref={(el) => setSectionRef(el, i)}>
          <TechSection tech={tech} index={i} />
        </div>
      ))}

      <section style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', position: 'relative', zIndex: 1, padding: '60px 24px' }}>
        <div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 16 }}>
            Ready to Build With{' '}
            <span className="text-gradient">Our Stack?</span>
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.05rem', maxWidth: 480, margin: '0 auto 32px', lineHeight: 1.7 }}>
            Every technology in our stack is battle-tested. Tell us what you need and we'll match you with the right experts.
          </p>
          <a href="/contact" className="btn-primary">Start the Conversation</a>
        </div>
      </section>
    </main>
  )
}
