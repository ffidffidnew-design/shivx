import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'
import { StarField } from '@/components/StarField'

export const Route = createFileRoute('/final')({
  component: FinalPage,
})

interface SetupData {
  partnerName: string
  yourName: string
  memory: string
  message: string
}

function RingSVG({ animate }: { animate: boolean }) {
  return (
    <svg
      width="160"
      height="160"
      viewBox="0 0 160 160"
      fill="none"
      style={{
        animation: animate ? 'float 3s ease-in-out infinite' : 'none',
        filter: 'drop-shadow(0 8px 32px rgba(201,168,76,0.4))',
      }}
    >
      {/* Ring band */}
      <ellipse cx="80" cy="100" rx="42" ry="14" fill="url(#bandGrad)" stroke="url(#bandStroke)" strokeWidth="2" />
      <rect x="38" y="86" width="84" height="14" fill="url(#bandGrad)" />
      <ellipse cx="80" cy="86" rx="42" ry="14" fill="url(#bandTop)" stroke="url(#bandStroke)" strokeWidth="1.5" />

      {/* Diamond setting */}
      <ellipse cx="80" cy="76" rx="22" ry="8" fill="url(#settingGrad)" stroke="url(#settingStroke)" strokeWidth="1" />

      {/* Diamond */}
      <polygon
        points="80,34 104,64 80,74 56,64"
        fill="url(#diamondFace)"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="0.8"
      />
      <polygon
        points="80,34 104,64 80,54"
        fill="url(#diamondLeft)"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="0.5"
      />
      <polygon
        points="80,34 56,64 80,54"
        fill="url(#diamondRight)"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="0.5"
      />
      <polygon
        points="80,74 104,64 80,54"
        fill="url(#diamondBottomR)"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="0.5"
      />
      <polygon
        points="80,74 56,64 80,54"
        fill="url(#diamondBottomL)"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="0.5"
      />

      {/* Diamond sparkles */}
      <line x1="80" y1="24" x2="80" y2="32" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="70" y1="26" x2="73" y2="33" stroke="rgba(255,255,255,0.6)" strokeWidth="1" strokeLinecap="round" />
      <line x1="90" y1="26" x2="87" y2="33" stroke="rgba(255,255,255,0.6)" strokeWidth="1" strokeLinecap="round" />
      <circle cx="80" cy="34" r="2.5" fill="rgba(255,255,255,0.9)" />

      <defs>
        <linearGradient id="bandGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d4a843" />
          <stop offset="30%" stopColor="#f0d080" />
          <stop offset="70%" stopColor="#c9a84c" />
          <stop offset="100%" stopColor="#a07830" />
        </linearGradient>
        <linearGradient id="bandTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f5e090" />
          <stop offset="100%" stopColor="#c9a84c" />
        </linearGradient>
        <linearGradient id="bandStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,240,160,0.8)" />
          <stop offset="100%" stopColor="rgba(160,120,48,0.4)" />
        </linearGradient>
        <linearGradient id="settingGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0c060" />
          <stop offset="100%" stopColor="#a07830" />
        </linearGradient>
        <linearGradient id="settingStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,240,160,0.6)" />
          <stop offset="100%" stopColor="rgba(160,120,48,0.3)" />
        </linearGradient>
        <linearGradient id="diamondFace" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(220,240,255,0.95)" />
          <stop offset="100%" stopColor="rgba(180,210,240,0.85)" />
        </linearGradient>
        <linearGradient id="diamondLeft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(200,225,255,0.8)" />
          <stop offset="100%" stopColor="rgba(160,200,240,0.7)" />
        </linearGradient>
        <linearGradient id="diamondRight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(240,248,255,0.9)" />
          <stop offset="100%" stopColor="rgba(200,225,255,0.75)" />
        </linearGradient>
        <linearGradient id="diamondBottomR" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(140,180,220,0.7)" />
          <stop offset="100%" stopColor="rgba(100,150,200,0.6)" />
        </linearGradient>
        <linearGradient id="diamondBottomL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(180,210,240,0.75)" />
          <stop offset="100%" stopColor="rgba(120,170,220,0.65)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function NoButton() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const btnRef = useRef<HTMLButtonElement>(null)
  const [clicks, setClicks] = useState(0)
  const [label, setLabel] = useState('No')

  const labels = ['No', 'Really?', 'Think again…', 'Are you sure?', 'Last chance…', 'Please?']

  const flee = () => {
    const vw = window.innerWidth - 140
    const vh = window.innerHeight - 80
    const newX = (Math.random() - 0.5) * vw * 0.8
    const newY = (Math.random() - 0.5) * vh * 0.8
    setPos({ x: newX, y: newY })
    const next = clicks + 1
    setClicks(next)
    setLabel(labels[Math.min(next, labels.length - 1)])
  }

  return (
    <button
      ref={btnRef}
      className="btn-no"
      onClick={flee}
      onMouseEnter={flee}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
        fontSize: Math.max(0.6, 0.85 - clicks * 0.05) + 'rem',
      }}
    >
      {label}
    </button>
  )
}

function BigConfetti() {
  const pieces = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: `${(i * 1.7 + 0.5) % 100}%`,
    color: i % 5 === 0 ? 'var(--gold)' : i % 5 === 1 ? 'var(--rose-light)' : i % 5 === 2 ? 'var(--gold-pale)' : i % 5 === 3 ? 'var(--rose-pale)' : 'rgba(255,255,255,0.7)',
    delay: `${(i * 0.06) % 2}s`,
    duration: `${3 + (i % 4) * 0.7}s`,
    size: 6 + (i % 6) * 2,
    shape: i % 3,
  }))

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 50, overflow: 'hidden' }}>
      {pieces.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute', top: '-20px', left: p.left,
            width: p.size,
            height: p.shape === 0 ? p.size : p.size * 0.5,
            background: p.color,
            borderRadius: p.shape === 2 ? '50%' : p.shape === 1 ? 2 : 1,
            animation: `confetti-fall ${p.duration} ease ${p.delay} both`,
          }}
        />
      ))}
    </div>
  )
}

function FinalPage() {
  const [data, setData] = useState<SetupData>({
    partnerName: '',
    yourName: '',
    memory: '',
    message: '',
  })
  const [step, setStep] = useState<'card' | 'answered-yes' | 'answered-no'>('card')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('proposal_setup') || '{}')
      setData({
        partnerName: saved.partnerName || 'my love',
        yourName: saved.yourName || '',
        memory: saved.memory || '',
        message: saved.message || '',
      })
    } catch {}
    setTimeout(() => setVisible(true), 150)
  }, [])

  const handleYes = () => setStep('answered-yes')

  if (step === 'answered-yes') {
    return (
      <div className="page-wrap" style={{
        background: 'radial-gradient(ellipse 80% 70% at 50% 50%, #1a0d2e 0%, #07050f 65%)',
        padding: '32px 20px',
      }}>
        <StarField count={160} />
        <BigConfetti />

        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 540 }}>
          <div style={{ fontSize: '4rem', marginBottom: 24, animation: 'heartbeat 1.2s ease-in-out infinite' }}>
            💍
          </div>

          <h1 className="font-display" style={{
            fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
            fontStyle: 'italic',
            fontWeight: 900,
            background: 'linear-gradient(135deg, var(--gold-pale), var(--gold), var(--rose-light), var(--gold-light))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: 16,
            animation: 'scaleIn 0.6s ease',
          }}>
            She said Yes!
          </h1>

          <div className="gold-divider" style={{ margin: '20px auto' }} />

          <p className="font-romantic" style={{
            fontSize: '1.3rem',
            color: 'var(--text-main)',
            lineHeight: 1.8,
            fontWeight: 300,
            marginBottom: 32,
            animation: 'fadeUp 0.7s ease 0.4s both',
          }}>
            Today, <span style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>{data.partnerName}</span>,<br />
            you made me the happiest person alive.
          </p>

          <div className="glass-card" style={{
            padding: '28px 32px',
            animation: 'fadeUp 0.7s ease 0.7s both',
          }}>
            <p className="font-romantic" style={{
              fontSize: '1.05rem',
              color: 'var(--text-muted)',
              lineHeight: 1.9,
              fontStyle: 'italic',
            }}>
              Forever starts now. ✦
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-wrap" style={{
      background: 'radial-gradient(ellipse 70% 80% at 50% 40%, #18093a 0%, #07050f 65%)',
      padding: '32px 20px',
    }}>
      <StarField count={120} />

      {/* Ambient glow */}
      <div style={{
        position: 'absolute',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(196,96,122,0.08) 0%, transparent 70%)',
        top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'relative', zIndex: 2,
        textAlign: 'center',
        maxWidth: 560,
        width: '100%',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}>
        {/* Ring */}
        <div style={{ marginBottom: 8, animation: 'fadeIn 0.8s ease 0.2s both' }}>
          <RingSVG animate />
        </div>

        {/* Ornament */}
        <div className="ornament" style={{ marginBottom: 12 }}>✦ ✦ ✦</div>

        {/* Main question */}
        <h1
          className="font-display"
          style={{
            fontSize: 'clamp(2.2rem, 7vw, 4rem)',
            fontStyle: 'italic',
            fontWeight: 900,
            background: 'linear-gradient(135deg, var(--gold-pale) 0%, var(--gold) 45%, var(--rose-light) 80%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            lineHeight: 1.15,
            marginBottom: 8,
            animation: 'fadeUp 0.8s ease 0.3s both',
          }}
        >
          {data.partnerName ? `${data.partnerName},` : ''}
          <br />
          Will you marry me?
        </h1>

        <div className="gold-divider" style={{ margin: '20px auto' }} />

        {/* Personal message */}
        {data.message && (
          <div
            className="glass-card"
            style={{
              padding: '28px 28px',
              marginBottom: 24,
              animation: 'fadeUp 0.8s ease 0.5s both',
            }}
          >
            <p className="font-romantic" style={{
              fontSize: '1.1rem',
              lineHeight: 1.9,
              color: 'var(--text-main)',
              fontWeight: 300,
              whiteSpace: 'pre-wrap',
              textAlign: 'left',
            }}>
              {data.message}
            </p>
            {data.yourName && (
              <>
                <div className="gold-divider" style={{ margin: '20px auto 12px' }} />
                <p className="font-romantic" style={{
                  color: 'var(--gold)',
                  fontSize: '1rem',
                  letterSpacing: '0.1em',
                  fontStyle: 'italic',
                }}>
                  — {data.yourName}, with all my love
                </p>
              </>
            )}
          </div>
        )}

        {/* Memory */}
        {data.memory && (
          <div
            className="glass-card"
            style={{
              padding: '20px 28px',
              marginBottom: 32,
              animation: 'fadeUp 0.8s ease 0.65s both',
              borderLeft: '3px solid rgba(201,168,76,0.4)',
              textAlign: 'left',
            }}
          >
            <p style={{
              fontFamily: 'Lato, sans-serif',
              fontSize: '0.68rem',
              letterSpacing: '0.2em',
              color: 'var(--gold)',
              textTransform: 'uppercase',
              marginBottom: 10,
            }}>
              A memory I'll never forget
            </p>
            <p className="font-romantic" style={{
              fontSize: '1rem',
              lineHeight: 1.8,
              color: 'var(--text-muted)',
              fontStyle: 'italic',
            }}>
              "{data.memory}"
            </p>
          </div>
        )}

        {/* Yes/No */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            animation: 'fadeUp 0.8s ease 0.85s both',
            position: 'relative',
          }}
        >
          <button className="btn-yes" onClick={handleYes}>
            Yes, forever!
          </button>
          <NoButton />
        </div>

        {/* Footer */}
        <p className="font-romantic" style={{
          marginTop: 40,
          fontSize: '0.85rem',
          color: 'var(--text-faint)',
          fontStyle: 'italic',
          animation: 'fadeIn 1s ease 1.2s both',
        }}>
          From the garden of butterflies, to here — every step was for you.
        </p>
      </div>
    </div>
  )
}
