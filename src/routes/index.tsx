import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { StarField } from '@/components/StarField'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function FloatingPetal({ style }: { style: React.CSSProperties }) {
  return (
    <div
      style={{
        position: 'absolute',
        width: 8,
        height: 12,
        borderRadius: '50% 50% 50% 0',
        background: 'linear-gradient(135deg, rgba(196,96,122,0.4), rgba(232,137,159,0.15))',
        ...style,
      }}
    />
  )
}

const PETALS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 5.7 + 3) % 100}%`,
  top: `${(i * 7.3 + 10) % 90}%`,
  rotate: `${i * 23}deg`,
  delay: `${(i * 0.4) % 3}s`,
  duration: `${4 + (i % 3)}s`,
}))

function LandingPage() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="page-wrap" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, #180d30 0%, #07050f 70%)' }}>
      <StarField count={140} />

      {/* Ambient gradient orbs */}
      <div style={{
        position: 'absolute', width: 600, height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
        top: '10%', left: '50%', transform: 'translateX(-50%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', width: 400, height: 400,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(196,96,122,0.07) 0%, transparent 70%)',
        bottom: '15%', right: '15%',
        pointerEvents: 'none',
      }} />

      {/* Floating petals */}
      {PETALS.map(p => (
        <FloatingPetal
          key={p.id}
          style={{
            left: p.left,
            top: p.top,
            transform: `rotate(${p.rotate})`,
            animation: `float ${p.duration} ease-in-out ${p.delay} infinite`,
            zIndex: 1,
          }}
        />
      ))}

      {/* Main content */}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 24px', maxWidth: 640 }}>
        {/* Ornamental top */}
        <div
          className="ornament"
          style={{
            opacity: visible ? 0.5 : 0,
            transition: 'opacity 1s ease 0.2s',
          }}
        >
          ✦ ✦ ✦
        </div>

        {/* Main title */}
        <h1
          className="font-display"
          style={{
            fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
            fontWeight: 900,
            fontStyle: 'italic',
            lineHeight: 1.1,
            marginTop: 24,
            marginBottom: 16,
            background: 'linear-gradient(135deg, var(--gold-pale) 0%, var(--gold) 40%, var(--rose-light) 80%, var(--gold-light) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.9s ease 0.4s, transform 0.9s ease 0.4s',
          }}
        >
          Something<br />Special
        </h1>

        {/* Subtitle */}
        <p
          className="font-romantic"
          style={{
            fontSize: 'clamp(1.1rem, 3vw, 1.5rem)',
            fontWeight: 300,
            color: 'var(--text-muted)',
            letterSpacing: '0.05em',
            marginBottom: 8,
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.9s ease 0.6s, transform 0.9s ease 0.6s',
          }}
        >
          awaits you on the other side
        </p>

        {/* Gold divider */}
        <div
          className="gold-divider"
          style={{
            margin: '28px auto',
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.9s ease 0.7s',
          }}
        />

        {/* Description */}
        <p
          className="font-romantic"
          style={{
            fontSize: '1.1rem',
            fontWeight: 300,
            color: 'var(--text-muted)',
            lineHeight: 1.8,
            marginBottom: 48,
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.9s ease 0.8s',
          }}
        >
          A journey of three moments,<br />
          a garden of butterflies,<br />
          and a question from the heart.
        </p>

        {/* CTA Button */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.9s ease 1s, transform 0.9s ease 1s',
          }}
        >
          <Link to="/setup" className="btn-primary" style={{ fontSize: '1.05rem' }}>
            <span style={{ fontSize: '1.2rem' }}>✦</span>
            Begin the Journey
          </Link>
        </div>

        {/* Bottom ornament */}
        <div
          style={{
            marginTop: 64,
            opacity: visible ? 0.3 : 0,
            transition: 'opacity 1.2s ease 1.2s',
          }}
        >
          <div style={{
            width: 120,
            height: 1,
            background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
            margin: '0 auto 12px',
          }} />
          <p className="font-romantic" style={{
            fontSize: '0.78rem',
            letterSpacing: '0.25em',
            color: 'var(--gold)',
            textTransform: 'uppercase',
          }}>
            Made with love
          </p>
        </div>
      </div>
    </div>
  )
}
