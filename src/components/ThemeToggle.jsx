import { useTheme } from '../hooks/useTheme'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      style={{
        width: 40,
        height: 40,
        borderRadius: '50%',
        background: 'var(--glass-bg)',
        border: '1px solid var(--color-glass-border-light)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        color: 'var(--color-text-primary)',
        fontSize: '1.1rem',
        flexShrink: 0,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'var(--glass-bg-hover)'
        e.currentTarget.style.borderColor = 'var(--color-glass-border)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'var(--glass-bg)'
        e.currentTarget.style.borderColor = 'var(--color-glass-border-light)'
      }}
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  )
}
