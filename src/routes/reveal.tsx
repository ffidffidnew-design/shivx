import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { StarField } from '@/components/StarField'

export const Route = createFileRoute('/reveal')({
  component: RevealPage,
})

function GiftBoxSVG({
  open,
  onClick,
}: {
  open: boolean
  onClick: () => void
}) {
  return (
    <svg
      width="240"
      height="260"
      viewBox="0 0 240 260"
      fill="none"
      onClick={onClick}
      style={{
        cursor: open ? 'default' : 'pointer',
        filter: 'drop-shadow(0 20px 50px rgba(201,168,76,0.25))',
        transition: 'filter 0.5s ease',
      }}
    >
      {/* Box body */}
      <rect x="20" y="110" width="200" height="140" rx="8" fill="url(#boxGrad)" stroke="url(#boxStroke)" strokeWidth="1.5" />
      {/* Box ribbon vertical */}
      <rect x="106" y="110" width="28" height="140" fill="url(#ribbonGrad)" opacity="0.9" />
      {/* Box ribbon horizontal */}
      <rect x="20" y="170" width="200" height="22" fill="url(#ribbonGrad)" opacity="0.9" />

      {/* Lid */}
      <g
        style={{
          transform: open ? 'translateY(-90px) rotate(-20deg)' : 'translateY(0) rotate(0deg)',
          transformOrigin: '120px 110px',
          transition: 'transform 0.9s cubic-bezier(0.34,1.56,0.64,1)',
        }}
      >
        <rect x="10" y="88" width="220" height="32" rx="6" fill="url(#lidGrad)" stroke="url(#boxStroke)" strokeWidth="1.5" />
        <rect x="106" y="88" width="28" height="32" fill="url(#ribbonGrad)" opacity="0.9" />

        {/* Bow */}
        <ellipse cx="95" cy="88" rx="30" ry="16"
          fill="url(#bowGrad)" stroke="url(#bowStroke)" strokeWidth="1"
          transform="rotate(-20, 95, 88)"
        />
        <ellipse cx="145" cy="88" rx="30" ry="16"
          fill="url(#bowGrad)" stroke="url(#bowStroke)" strokeWidth="1"
          transform="rotate(20, 145, 88)"
        />
        <circle cx="120" cy="88" r="14" fill="url(#bowCenter)" stroke="url(#bowStroke)" strokeWidth="1" />

        {/* Bow ribbons */}
        <path d="M110 95 Q98 115 85 125" stroke="url(#ribbonGrad)" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.8" />
        <path d="M130 95 Q142 115 155 125" stroke="url(#ribbonGrad)" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.8" />
      </g>

      {/* Sparkles when open */}
      {open && (
        <>
          <circle cx="80" cy="80" r="4" fill="var(--gold-light)" opacity="0.9" style={{ animation: 'twinkle 0.6s ease 0.3s both' }} />
          <circle cx="160" cy="70" r="3" fill="var(--rose-light)" opacity="0.9" style={{ animation: 'twinkle 0.6s ease 0.5s both' }} />
          <circle cx="50" cy="60" r="2.5" fill="var(--gold)" opacity="0.8" style={{ animation: 'twinkle 0.6s ease 0.7s both' }} />
          <circle cx="190" cy="55" r="3.5" fill="var(--rose)" opacity="0.8" style={{ animation: 'twinkle 0.6s ease 0.4s both' }} />
          <circle cx="120" cy="40" r="5" fill="var(--gold-light)" opacity="0.9" style={{ animation: 'twinkle 0.7s ease 0.2s both' }} />
          <path d="M115 40 L120 30 L125 40 L135 44 L125 48 L120 58 L115 48 L105 44 Z"
            fill="rgba(245,228,176,0.8)"
            style={{ animation: 'scaleIn 0.5s ease 0.4s both' }}
          />
        </>
      )}

      <defs>
        <linearGradient id="boxGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1a0e35" />
          <stop offset="100%" stopColor="#0d0720" />
        </linearGradient>
        <linearGradient id="lidGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22123d" />
          <stop offset="100%" stopColor="#160b28" />
        </linearGradient>
        <linearGradient id="boxStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(201,168,76,0.6)" />
          <stop offset="100%" stopColor="rgba(201,168,76,0.2)" />
        </linearGradient>
        <linearGradient id="ribbonGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d4a843" />
          <stop offset="50%" stopColor="#f0d080" />
          <stop offset="100%" stopColor="#c9a84c" />
        </linearGradient>
        <linearGradient id="bowGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c4607a" />
          <stop offset="100%" stopColor="#e8899f" />
        </linearGradient>
        <linearGradient id="bowCenter" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d4a843" />
          <stop offset="100%" stopColor="#c9a84c" />
        </linearGradient>
        <linearGradient id="bowStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(245,196,208,0.6)" />
          <stop offset="100%" stopColor="rgba(201,168,76,0.4)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function Confetti() {
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: `${(i * 2.6 + 1) % 100}%`,
    color: i % 4 === 0
      ? 'var(--gold)'
      : i % 4 === 1
      ? 'var(--rose-light)'
      : i % 4 === 2
      ? 'var(--gold-pale)'
      : 'var(--rose-pale)',
    delay: `${(i * 0.08) % 1.5}s`,
    duration: `${2.5 + (i % 3) * 0.8}s`,
    size: 5 + (i % 5) * 2,
  }))

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 20, overflow: 'hidden' }}>
      {pieces.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            top: '-20px',
            left: p.left,
            width: p.size,
            height: p.size * 0.5,
            background: p.color,
            borderRadius: 2,
            animation: `confetti-fall ${p.duration} ease ${p.delay} both`,
          }}
        />
      ))}
    </div>
  )
}

function RevealPage() {
  const [open, setOpen] = useState(false)
  const [showMessage, setShowMessage] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [partnerName, setPartnerName] = useState('')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('proposal_setup') || '{}')
      setPartnerName(saved.partnerName || 'my love')
    } catch {}
    setTimeout(() => setVisible(true), 100)
  }, [])

  const handleOpen = () => {
    if (open) return
    setOpen(true)
    setShowConfetti(true)
    setTimeout(() => setShowMessage(true), 1000)
    setTimeout(() => setShowConfetti(false), 3500)
  }

  return (
    <div className="page-wrap" style={{
      background: 'radial-gradient(ellipse 80% 70% at 50% 50%, #160d30 0%, #07050f 70%)',
      padding: '32px 20px',
    }}>
      <StarField count={100} />

      {showConfetti && <Confetti />}

      <div style={{
        position: 'relative', zIndex: 2,
        textAlign: 'center',
        maxWidth: 540,
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.6s ease',
      }}>
        {/* Header */}
        <p className="font-romantic" style={{
          color: 'var(--gold)',
          fontSize: '0.85rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          marginBottom: 12,
        }}>
          A gift for you
        </p>

        <h2 className="font-display" style={{
          fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
          fontStyle: 'italic',
          color: 'var(--text-main)',
          marginBottom: 8,
        }}>
          {open ? `For ${partnerName}` : 'Something awaits…'}
        </h2>

        <div className="gold-divider" style={{ margin: '20px auto 36px' }} />

        {/* Gift box */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: open ? 40 : 0,
        }}>
          <div
            style={{
              animation: !open ? 'float 3s ease-in-out infinite' : 'none',
              transition: 'margin 0.5s ease',
            }}
          >
            <GiftBoxSVG open={open} onClick={handleOpen} />
          </div>
        </div>

        {/* Instruction */}
        {!open && (
          <p className="font-romantic" style={{
            color: 'var(--text-muted)',
            fontSize: '1.05rem',
            fontStyle: 'italic',
            marginTop: 24,
            animation: 'fadeUp 0.6s ease 0.5s both',
          }}>
            Click the box to open your gift
          </p>
        )}

        {/* Message revealed */}
        {showMessage && (
          <div style={{ animation: 'fadeUp 0.8s ease forwards' }}>
            <div className="glass-card" style={{ padding: '36px 32px', marginBottom: 32 }}>
              <div style={{ fontSize: '2.5rem', marginBottom: 16, animation: 'heartbeat 1.5s ease-in-out infinite' }}>
                💍
              </div>
              <h3 className="font-display" style={{
                fontSize: '1.6rem',
                fontStyle: 'italic',
                color: 'var(--gold-light)',
                marginBottom: 12,
              }}>
                You caught every butterfly
              </h3>
              <div className="gold-divider" style={{ marginBottom: 20 }} />
              <p className="font-romantic" style={{
                fontSize: '1.15rem',
                lineHeight: 1.8,
                color: 'var(--text-main)',
                fontWeight: 300,
              }}>
                Each one carried a piece of the question<br />
                that lives in my heart for you,{' '}
                <span style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>{partnerName}</span>.
              </p>
            </div>

            <Link to="/final" className="btn-primary" style={{ fontSize: '1.05rem' }}>
              <span>✦</span>
              Open the Proposal
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
