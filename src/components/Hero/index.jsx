import { lazy, Suspense, useRef, useState, useEffect, useLayoutEffect, useMemo, useContext } from 'react'
import { gsap } from 'gsap'
import HeroText from './HeroText'
import HeroButtons from './HeroButtons'
import { createFx, createEntranceTimeline, createScrollTimeline } from './HeroTimeline'
import { ThemeContext } from '../../context/ThemeContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'

// 3D scene (three.js + drei + postprocessing) is code-split and streamed in
const HeroScene = lazy(() => import('./HeroScene'))

export default function Hero() {
  const sectionRef = useRef(null)
  const canvasWrapRef = useRef(null)
  const textWrapRef = useRef(null)
  const mouse = useRef([0, 0])
  const [hovered, setHovered] = useState(false)
  const fx = useMemo(createFx, [])
  const reduced = useReducedMotion()
  const { theme } = useContext(ThemeContext)

  if (import.meta.env.DEV) {
    // Debug handle for driving/inspecting the hero from the console
    window.__hero = { fx, gsap }
  }

  // Normalized mouse for camera parallax + laptop tilt
  useEffect(() => {
    const handler = (e) => {
      mouse.current = [
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1,
      ]
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  // Hover → cloud connection sequence (uplink, processing, return signal)
  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : ''
    const tween = gsap.to(fx, {
      activation: hovered ? 1 : 0,
      duration: hovered ? 1.8 : 1.0,
      ease: hovered ? 'power2.inOut' : 'power2.out',
      overwrite: 'auto',
    })
    return () => tween.kill()
  }, [hovered, fx])

  // Master entrance + scroll choreography. Layout effect so the timeline's
  // from-states are applied before first paint (no flash of visible text).
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('.hero-label, .hero-word, .hero-subtitle, .hero-buttons > *', {
          opacity: 1, y: 0, yPercent: 0, clearProps: 'filter',
        })
        gsap.set(canvasWrapRef.current, { opacity: 1 })
        fx.reveal = 1
        fx.particles = 1
        return
      }
      createEntranceTimeline(fx, canvasWrapRef.current)
      createScrollTimeline(sectionRef.current, fx, textWrapRef.current, canvasWrapRef.current)
    }, sectionRef)
    return () => ctx.revert()
  }, [fx, reduced])

  return (
    <section ref={sectionRef} className="hero-section">
      {/* Full-bleed 3D scene: background, particles, laptop and cloud share one camera */}
      <div ref={canvasWrapRef} className="hero-canvas">
        {!reduced && (
          <Suspense fallback={null}>
            <HeroScene
              fx={fx}
              mouse={mouse}
              hovered={hovered}
              setHovered={setHovered}
              theme={theme}
              eventSource={sectionRef}
            />
          </Suspense>
        )}
      </div>

      <div className="page-container hero-content">
        <div className="hero-grid">
          <div ref={textWrapRef}>
            <HeroText />
            <HeroButtons />
          </div>
          {/* Reserved space for the 3D focus objects on wide screens */}
          <div className="hero-spacer" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
