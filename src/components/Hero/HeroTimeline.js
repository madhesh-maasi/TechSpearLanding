import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// `fx` is a plain mutable object read every frame by the 3D scene:
//   reveal     0→1  scene entrance (laptop rises, camera settles)
//   particles  0→1  ambient dust + background fade-in
//   activation 0→1  hover: data-flow sequence to the cloud
//   scroll     0→1  scroll-out progress (camera pulls back, cloud dissolves)
export function createFx() {
  return { reveal: 0, particles: 0, activation: 0, scroll: 0 }
}

// Cinematic entrance. String selectors are scoped by the gsap.context in index.jsx.
export function createEntranceTimeline(fx, canvasEl) {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  // 1. Background fades in
  tl.to(canvasEl, { opacity: 1, duration: 1.4, ease: 'power2.inOut' }, 0)

  // 2. Particles begin drifting
  tl.to(fx, { particles: 1, duration: 2.0, ease: 'power2.inOut' }, 0.15)

  // 3. Label, then headline words slide up line by line with stagger
  tl.fromTo('.hero-label',
    { opacity: 0, y: 24, filter: 'blur(8px)' },
    { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9 }, 0.4)

  tl.fromTo('.hero-line-1 .hero-word',
    { yPercent: 120, opacity: 0, filter: 'blur(10px)' },
    { yPercent: 0, opacity: 1, filter: 'blur(0px)', duration: 1.1, stagger: 0.09, ease: 'power4.out' }, 0.6)

  tl.fromTo('.hero-line-2 .hero-word',
    { yPercent: 120, opacity: 0, filter: 'blur(10px)' },
    { yPercent: 0, opacity: 1, filter: 'blur(0px)', duration: 1.1, stagger: 0.09, ease: 'power4.out' }, 0.85)

  // 4. Gradient keywords ignite with a glow that settles into a soft rest
  //    (starts after the word blur-in finishes so the filter tweens don't fight)
  tl.fromTo('.hero-gradient-word',
    { filter: 'drop-shadow(0 0 0px rgba(74,222,128,0))' },
    { filter: 'drop-shadow(0 0 26px rgba(74,222,128,0.5))', duration: 0.9, ease: 'power2.inOut', immediateRender: false }, 1.85)
  tl.to('.hero-gradient-word',
    { filter: 'drop-shadow(0 0 12px rgba(74,222,128,0.28))', duration: 1.2, ease: 'power2.inOut' }, 2.75)

  // 5. Subtitle, 6. CTA buttons
  tl.fromTo('.hero-subtitle',
    { opacity: 0, y: 24, filter: 'blur(6px)' },
    { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9 }, 1.55)

  tl.fromTo('.hero-buttons > *',
    { opacity: 0, y: 22 },
    { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 }, 1.8)

  // 7. The 3D scene materializes while the text finishes
  tl.to(fx, { reveal: 1, duration: 2.0, ease: 'power3.inOut' }, 1.5)

  // Endless shimmer across the gradient words (runs outside the entrance)
  gsap.to('.hero-gradient-word', {
    backgroundPosition: '200% 50%',
    duration: 7,
    ease: 'none',
    repeat: -1,
  })

  return tl
}

// Scroll-out: camera pulls back (read from fx in HeroCamera), text drifts up,
// the scene dims and the cloud dissolves into the next section.
export function createScrollTimeline(sectionEl, fx, textEl, canvasEl) {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionEl,
      start: 'top top',
      end: 'bottom 25%',
      scrub: 1.2,
      invalidateOnRefresh: true,
    },
  })

  tl.to(fx, { scroll: 1, ease: 'none', duration: 1 }, 0)
  tl.to(textEl, { y: -90, opacity: 0, filter: 'blur(6px)', ease: 'power1.in', duration: 0.8 }, 0)
  tl.to(canvasEl, { opacity: 0.25, ease: 'power1.in', duration: 1 }, 0.15)

  return tl
}
