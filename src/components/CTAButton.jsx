import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'

export default function CTAButton({ children, to, variant = 'primary', style = {}, ...props }) {
  const ref = useRef(null)

  const handleMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(el, {
      x: x * 0.15,
      y: y * 0.15,
      duration: 0.4,
      ease: 'power2.out',
    })
  }

  const handleMouseLeave = () => {
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.3)',
    })
  }

  const className = variant === 'primary' ? 'btn-primary' : 'btn-ghost'

  if (to) {
    return (
      <Link
        ref={ref}
        to={to}
        className={className}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        {...props}
      >
        {children}
      </Link>
    )
  }

  return (
    <button
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      {...props}
    >
      {children}
    </button>
  )
}
