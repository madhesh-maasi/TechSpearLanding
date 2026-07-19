import { useRef, useMemo, useEffect } from 'react'

export default function TechBackground() {
  const canvasRef = useRef(null)
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handler = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  const particles = useMemo(() => {
    const arr = []
    for (let i = 0; i < 60; i++) {
      arr.push({
        x: Math.random(),
        y: Math.random(),
        size: 40 + Math.random() * 120,
        speed: 0.02 + Math.random() * 0.04,
        opacity: 0.03 + Math.random() * 0.04,
        hue: Math.random() > 0.5 ? 150 : 190,
        blur: 40 + Math.random() * 60,
        phase: Math.random() * Math.PI * 2,
      })
    }
    return arr
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let raf

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      const w = canvas.width
      const h = canvas.height

      ctx.clearRect(0, 0, w, h)

      particles.forEach((p, i) => {
        const x = p.x * w + Math.sin(Date.now() * p.speed * 0.001 + p.phase) * 60
        const y = p.y * h + Math.cos(Date.now() * p.speed * 0.001 + p.phase * 1.3) * 40

        const dx = mouse.current.x - x
        const dy = mouse.current.y - y
        const dist = Math.sqrt(dx * dx + dy * dy)
        let offsetX = 0
        let offsetY = 0
        if (dist < 200) {
          const force = (200 - dist) / 200 * 30
          offsetX = -dx / dist * force
          offsetY = -dy / dist * force
        }

        const gradient = ctx.createRadialGradient(x + offsetX, y + offsetY, 0, x + offsetX, y + offsetY, p.size)
        gradient.addColorStop(0, `hsla(${p.hue + i * 3}, 70%, 60%, ${p.opacity * 2})`)
        gradient.addColorStop(0.5, `hsla(${p.hue + i * 3}, 70%, 50%, ${p.opacity})`)
        gradient.addColorStop(1, `hsla(${p.hue + i * 3}, 70%, 40%, 0)`)

        ctx.beginPath()
        ctx.arc(x + offsetX, y + offsetY, p.size, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.filter = `blur(${p.blur}px)`
        ctx.fill()
      })

      ctx.filter = 'none'

      raf = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [particles])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        transition: 'opacity 0.6s ease',
      }}
    />
  )
}
