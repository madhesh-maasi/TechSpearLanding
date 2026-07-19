import { useState, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { PORTFOLIO_ITEMS, PORTFOLIO_FILTERS } from '../data/siteData'

gsap.registerPlugin(Flip)

export default function PortfolioFilter() {
  const [active, setActive] = useState('All')
  const gridRef = useRef(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const items = grid.querySelectorAll('.portfolio-item')

    const state = Flip.getState(items)
    items.forEach((item) => {
      const show = active === 'All' || item.dataset.category === active
      item.style.display = show ? 'block' : 'none'
    })
    Flip.from(state, {
      duration: 0.6,
      ease: 'power3.inOut',
      stagger: 0.04,
      scale: true,
      absolute: true,
    })
  }, [active])

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap' }}>
        {PORTFOLIO_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            style={{
              padding: '10px 24px',
              borderRadius: 8,
              fontSize: '0.9rem',
              fontWeight: active === f ? 600 : 400,
              background: active === f ? 'rgba(74, 222, 128, 0.15)' : 'rgba(255,255,255,0.04)',
              border: active === f ? '1px solid rgba(74, 222, 128, 0.3)' : '1px solid rgba(255,255,255,0.08)',
              color: active === f ? 'var(--color-accent-mint)' : 'var(--color-text-secondary)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      <div
        ref={gridRef}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 20,
        }}
      >
        {PORTFOLIO_ITEMS.map((item) => (
          <div
            key={item.title}
            className="portfolio-item glass-card"
            data-category={item.category}
            style={{ padding: 28 }}
          >
            <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-accent-mint)', marginBottom: 12, display: 'block' }}>
              {item.category}
            </span>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 8 }}>{item.title}</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
