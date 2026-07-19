import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { CLIENTS } from '../data/siteData'

export default function ClientMarquee() {
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const ctx = gsap.context(() => {
      const items = track.children
      const totalWidth = Array.from(items).reduce((sum, item) => sum + item.offsetWidth + 48, 0)

      gsap.to(track, {
        x: -totalWidth / 2,
        duration: 30,
        ease: 'none',
        repeat: -1,
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div style={{ overflow: 'hidden', position: 'relative' }}>
      <div style={{ display: 'flex', gap: 48, width: 'max-content' }} ref={trackRef}>
        {[...CLIENTS, ...CLIENTS].map((client, i) => (
          <span
            key={`${client}-${i}`}
            style={{
              fontSize: '1.1rem',
              fontWeight: 700,
              letterSpacing: '0.05em',
              color: 'var(--color-text-tertiary)',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              opacity: 0.7,
            }}
          >
            {client}
          </span>
        ))}
      </div>
    </div>
  )
}
