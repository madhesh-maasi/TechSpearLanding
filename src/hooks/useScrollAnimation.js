import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollAnimation(ref, options = {}) {
  const { from = {}, to = {}, scrub = false, markers = false } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(el, from, {
        ...to,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'top 20%',
          scrub,
          markers,
          toggleActions: 'play none none reverse',
        },
      })
    })

    return () => ctx.revert()
  }, [ref, from, to, scrub, markers])
}
