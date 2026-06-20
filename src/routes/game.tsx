import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState, useEffect, useRef, useCallback } from 'react'
import { StarField } from '@/components/StarField'
import type { ButterflyData } from '@/components/Butterfly'

export const Route = createFileRoute('/game')({
  component: GamePage,
})

const PHRASE = 'WILL YOU MARRY ME'
const LETTERS = PHRASE.replace(/ /g, '').split('')

const COLORS = [
  { body: '#c9a84c', wing: 'rgba(232,201,122,0.88)' },
  { body: '#c4607a', wing: 'rgba(232,137,159,0.88)' },
  { body: '#9b7dd4', wing: 'rgba(190,170,228,0.88)' },
  { body: '#5fa8c0', wing: 'rgba(140,196,218,0.88)' },
  { body: '#c9b08c', wing: 'rgba(232,216,176,0.88)' },
]

function makeButterflyList(w: number, h: number): ButterflyData[] {
  return LETTERS.map((letter, i) => {
    const c = COLORS[i % COLORS.length]
    return {
      id: i,
      x: 80 + Math.random() * (w - 160),
      y: 80 + Math.random() * (h - 200),
      vx: (Math.random() - 0.5) * 1.4,
      vy: (Math.random() - 0.5) * 1.4,
      color: c.body,
      wingColor: c.wing,
      letter,
      caught: false,
      size: 18 + Math.random() * 10,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.8 + Math.random() * 0.6,
    }
  })
}

// SVG butterfly that actually renders in the DOM
function SvgButterfly({
  b, flapT, onClick,
}: {
  b: ButterflyData
  flapT: number
  onClick: () => void
}) {
  const flap = Math.sin(flapT * b.wobbleSpeed + b.wobble)
  const scaleX = 0.4 + 0.6 * Math.abs(flap)
  const s = b.size

  return (
    <g
      transform={`translate(${b.x}, ${b.y})`}
      onClick={onClick}
      style={{ cursor: 'pointer' }}
    >
      {/* click target */}
      <circle r={s * 2.2} fill="transparent" />

      {/* left upper wing */}
      <ellipse cx={-s * 0.9 * scaleX} cy={-s * 0.3} rx={s * 0.9} ry={s * 0.55}
        fill={b.wingColor} stroke={b.color} strokeWidth="0.8" opacity="0.93"
        transform={`scale(${scaleX},1)`}
      />
      {/* left lower wing */}
      <ellipse cx={-s * 0.6 * scaleX} cy={s * 0.35} rx={s * 0.55} ry={s * 0.35}
        fill={b.wingColor} stroke={b.color} strokeWidth="0.6" opacity="0.82"
        transform={`scale(${scaleX},1)`}
      />
      {/* right upper wing */}
      <ellipse cx={s * 0.9 * scaleX} cy={-s * 0.3} rx={s * 0.9} ry={s * 0.55}
        fill={b.wingColor} stroke={b.color} strokeWidth="0.8" opacity="0.93"
        transform={`scale(${scaleX},1)`}
      />
      {/* right lower wing */}
      <ellipse cx={s * 0.6 * scaleX} cy={s * 0.35} rx={s * 0.55} ry={s * 0.35}
        fill={b.wingColor} stroke={b.color} strokeWidth="0.6" opacity="0.82"
        transform={`scale(${scaleX},1)`}
      />
      {/* body */}
      <ellipse cx={0} cy={0} rx={s * 0.22} ry={s * 0.65} fill={b.color} />
      <circle cx={0} cy={-s * 0.7} r={s * 0.2} fill={b.color} />
      {/* antennae */}
      <line x1={-s*0.1} y1={-s*0.8} x2={-s*0.5} y2={-s*1.3} stroke={b.color} strokeWidth="0.7" />
      <circle cx={-s*0.5} cy={-s*1.3} r={1.5} fill={b.color} />
      <line x1={s*0.1} y1={-s*0.8} x2={s*0.5} y2={-s*1.3} stroke={b.color} strokeWidth="0.7" />
      <circle cx={s*0.5} cy={-s*1.3} r={1.5} fill={b.color} />
      {/* wing shimmer */}
      <ellipse cx={-s*0.7*scaleX} cy={-s*0.25} rx={s*0.3} ry={s*0.22}
        fill="rgba(255,255,255,0.13)" transform={`scale(${scaleX},1)`} />
      <ellipse cx={s*0.7*scaleX} cy={-s*0.25} rx={s*0.3} ry={s*0.22}
        fill="rgba(255,255,255,0.13)" transform={`scale(${scaleX},1)`} />
      {/* letter */}
      <text
        y={-s * 1.7}
        textAnchor="middle"
        fill="rgba(245,228,176,0.75)"
        fontSize={s * 0.85}
        fontFamily="Playfair Display, serif"
        fontWeight="700"
        style={{ pointerEvents: 'none', userSelect: 'none' }}
      >
        {b.letter}
      </text>
    </g>
  )
}

function PhraseDisplay({ caught, partnerName }: { caught: boolean[]; partnerName: string }) {
  const words = PHRASE.split(' ')
  let idx = 0
  return (
    <div style={{ textAlign: 'center' }}>
      <p style={{
        fontFamily: 'Lato, sans-serif',
        fontSize: '0.7rem',
        letterSpacing: '0.2em',
        color: 'var(--gold)',
        textTransform: 'uppercase',
        marginBottom: 10,
      }}>
        Catch the butterflies to reveal the message for {partnerName || 'you'}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-end', gap: 4 }}>
        {words.map((word, wi) => (
          <div key={wi} style={{ display: 'flex', gap: 3, marginRight: wi < words.length - 1 ? 8 : 0 }}>
            {word.split('').map((_ch, li) => {
              const tileIdx = idx++
              const isRevealed = caught[tileIdx]
              return (
                <div key={li} className={`letter-tile ${isRevealed ? 'revealed' : ''}`}>
                  {isRevealed ? LETTERS[tileIdx] : ''}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

function CatchEffect({ x, y, letter }: { x: number; y: number; letter: string }) {
  return (
    <div style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: 'translate(-50%, -50%)',
      pointerEvents: 'none',
      zIndex: 20,
      animation: 'fadeUp 0.8s ease forwards',
      fontFamily: 'Playfair Display, serif',
      fontSize: '2rem',
      fontWeight: 700,
      color: 'var(--gold-light)',
      textShadow: '0 0 20px rgba(201,168,76,0.8)',
    }}>
      {letter}
    </div>
  )
}

function GamePage() {
  const navigate = useNavigate()
  const areaRef = useRef<HTMLDivElement>(null)
  const [butterflies, setButterflies] = useState<ButterflyData[]>([])
  const [caught, setCaught] = useState<boolean[]>(new Array(LETTERS.length).fill(false))
  const [effects, setEffects] = useState<{ id: number; x: number; y: number; letter: string }[]>([])
  const [flapT, setFlapT] = useState(0)
  const [partnerName, setPartnerName] = useState('')
  const [allCaught, setAllCaught] = useState(false)
  const [dims, setDims] = useState({ w: 800, h: 600 })
  const rafRef = useRef<number>(0)
  const lastRef = useRef<number>(0)
  const effectIdRef = useRef(0)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('proposal_setup') || '{}')
      setPartnerName(saved.partnerName || 'you')
    } catch {}
  }, [])

  useEffect(() => {
    const measure = () => {
      if (!areaRef.current) return
      const r = areaRef.current.getBoundingClientRect()
      setDims({ w: r.width, h: r.height })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useEffect(() => {
    if (dims.w > 0) {
      setButterflies(makeButterflyList(dims.w, dims.h))
    }
  }, [dims.w])

  // Animation loop
  useEffect(() => {
    const tick = (ts: number) => {
      const dt = Math.min((ts - lastRef.current) / 16.67, 3)
      lastRef.current = ts

      setFlapT(t => t + 0.18)
      setButterflies(prev => prev.map(b => {
        if (b.caught) return b
        let nx = b.x + b.vx * dt
        let ny = b.y + b.vy * dt
        let nvx = b.vx
        let nvy = b.vy

        // Bounce off edges
        if (nx < 30 || nx > dims.w - 30) { nvx = -nvx; nx = Math.max(30, Math.min(dims.w - 30, nx)) }
        if (ny < 50 || ny > dims.h - 50) { nvy = -nvy; ny = Math.max(50, Math.min(dims.h - 50, ny)) }

        // Occasional random drift
        if (Math.random() < 0.008) {
          nvx += (Math.random() - 0.5) * 0.8
          nvy += (Math.random() - 0.5) * 0.8
          const speed = Math.sqrt(nvx * nvx + nvy * nvy)
          if (speed > 2.2) { nvx = nvx / speed * 2.2; nvy = nvy / speed * 2.2 }
          if (speed < 0.4) { nvx *= 1.5; nvy *= 1.5 }
        }

        return { ...b, x: nx, y: ny, vx: nvx, vy: nvy }
      }))

      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [dims])

  const catchButterfly = useCallback((id: number, x: number, y: number) => {
    setCaught(prev => {
      const next = [...prev]
      next[id] = true
      return next
    })
    setButterflies(prev => prev.map(b => b.id === id ? { ...b, caught: true } : b))

    const eid = ++effectIdRef.current
    setEffects(prev => [...prev, { id: eid, x, y, letter: LETTERS[id] }])
    setTimeout(() => setEffects(prev => prev.filter(e => e.id !== eid)), 900)
  }, [])

  // Check win
  useEffect(() => {
    if (caught.every(Boolean) && caught.length > 0) {
      setTimeout(() => setAllCaught(true), 600)
      setTimeout(() => navigate({ to: '/reveal' }), 2400)
    }
  }, [caught, navigate])

  const caughtCount = caught.filter(Boolean).length
  const progress = LETTERS.length > 0 ? (caughtCount / LETTERS.length) * 100 : 0

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
      position: 'relative',
      background: 'radial-gradient(ellipse 100% 80% at 60% 30%, #0e1a2e 0%, #07050f 60%)',
    }}>
      <StarField count={80} />

      {/* Garden ground glow */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '30%',
        background: 'linear-gradient(to top, rgba(20,40,20,0.4) 0%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      {/* Header HUD */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        zIndex: 10,
        padding: '16px 24px',
        background: 'linear-gradient(to bottom, rgba(7,5,15,0.8) 0%, transparent 100%)',
      }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <PhraseDisplay caught={caught} partnerName={partnerName} />
          {/* Progress bar */}
          <div style={{
            marginTop: 12,
            height: 3,
            background: 'rgba(255,255,255,0.06)',
            borderRadius: 2,
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              width: `${progress}%`,
              background: 'linear-gradient(90deg, var(--gold), var(--rose-light))',
              borderRadius: 2,
              transition: 'width 0.4s ease',
            }} />
          </div>
          <p style={{
            textAlign: 'center',
            marginTop: 6,
            fontSize: '0.72rem',
            fontFamily: 'Lato, sans-serif',
            color: 'var(--text-faint)',
            letterSpacing: '0.1em',
          }}>
            {caughtCount} of {LETTERS.length} butterflies caught
          </p>
        </div>
      </div>

      {/* Game Area */}
      <div ref={areaRef} style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
        <svg
          width={dims.w}
          height={dims.h}
          style={{ position: 'absolute', inset: 0, cursor: 'crosshair' }}
        >
          {butterflies.map(b => (
            <SvgButterfly
              key={b.id}
              b={b}
              flapT={flapT}
              onClick={() => catchButterfly(b.id, b.x, b.y)}
            />
          ))}
        </svg>

        {/* Catch effects */}
        {effects.map(e => (
          <CatchEffect key={e.id} x={e.x} y={e.y} letter={e.letter} />
        ))}
      </div>

      {/* Win overlay */}
      {allCaught && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(7,5,15,0.7)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 30,
          animation: 'fadeIn 0.6s ease forwards',
        }}>
          <div style={{ textAlign: 'center' }}>
            <h2 className="font-display" style={{
              fontSize: '3rem',
              fontStyle: 'italic',
              background: 'linear-gradient(135deg, var(--gold-pale), var(--gold), var(--rose-light))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'scaleIn 0.5s ease',
            }}>
              Will You Marry Me?
            </h2>
            <p className="font-romantic" style={{
              color: 'var(--text-muted)',
              fontSize: '1.1rem',
              marginTop: 16,
              animation: 'fadeUp 0.6s ease 0.3s both',
            }}>
              Opening your gift…
            </p>
          </div>
        </div>
      )}

      {/* Instructions (fade out after 4s) */}
      <InstructionHint />
    </div>
  )
}

function InstructionHint() {
  const [show, setShow] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 4000)
    return () => clearTimeout(t)
  }, [])

  return (
    <div style={{
      position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
      zIndex: 10,
      opacity: show ? 1 : 0,
      transition: 'opacity 0.8s ease',
      pointerEvents: 'none',
    }}>
      <div style={{
        background: 'rgba(255,255,255,0.06)',
        border: '1px solid var(--border)',
        borderRadius: 50,
        padding: '10px 24px',
        backdropFilter: 'blur(10px)',
      }}>
        <p style={{
          fontFamily: 'Lato, sans-serif',
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
          letterSpacing: '0.08em',
        }}>
          Tap the butterflies to catch them
        </p>
      </div>
    </div>
  )
}
