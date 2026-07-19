import { TECH_SHOWCASE } from '../data/techShowcase'

export default function ProgressIndicator({ active }) {
  return (
    <div
      style={{
        position: 'fixed',
        right: 28,
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        alignItems: 'flex-end',
      }}
    >
      {TECH_SHOWCASE.map((tech, i) => {
        const isActive = active === i
        return (
          <div
            key={tech.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              opacity: isActive ? 1 : 0.3,
            }}
          >
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: isActive ? 600 : 400,
                color: isActive ? 'var(--color-accent-mint)' : 'var(--color-text-tertiary)',
                whiteSpace: 'nowrap',
                transition: 'all 0.3s ease',
                display: isActive ? 'block' : 'none',
              }}
            >
              {tech.name}
            </span>
            <div
              style={{
                width: isActive ? 10 : 6,
                height: isActive ? 10 : 6,
                borderRadius: '50%',
                background: isActive ? 'var(--gradient-accent)' : 'var(--color-text-tertiary)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: isActive ? '0 0 12px rgba(74,222,128,0.4)' : 'none',
                flexShrink: 0,
              }}
            />
          </div>
        )
      })}
    </div>
  )
}
