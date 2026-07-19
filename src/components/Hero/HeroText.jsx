// Presentational only — every element is animated by the master timeline in
// HeroTimeline.js via the .hero-* classes.

const LINES = [
  { className: 'hero-line-1', words: [{ text: 'Build' }, { text: 'Intelligent', gradient: true }] },
  { className: 'hero-line-2', words: [{ text: 'Digital' }, { text: 'Experiences' }] },
]

export default function HeroText() {
  return (
    <div>
      <div className="hero-label">
        <span className="hero-label-dot" />
        AI-First Engineering
      </div>

      <h1 className="hero-headline">
        {LINES.map((line) => (
          <span key={line.className} className={`hero-line ${line.className}`}>
            {line.words.map((word) => (
              <span key={word.text} className={`hero-word${word.gradient ? ' hero-gradient-word' : ''}`}>
                {word.text}
              </span>
            ))}
          </span>
        ))}
      </h1>

      <p className="hero-subtitle">
        We engineer <strong>AI-native</strong> applications and intelligent{' '}
        <strong>cloud</strong> infrastructure that transform how businesses
        operate, connect, and scale.
      </p>
    </div>
  )
}
