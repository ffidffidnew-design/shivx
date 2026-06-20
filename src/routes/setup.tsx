import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { StarField } from '@/components/StarField'
import { GlassCard } from '@/components/GlassCard'

export const Route = createFileRoute('/setup')({
  component: SetupPage,
})

interface SetupData {
  partnerName: string
  yourName: string
  memory: string
  message: string
}

const STEP_CONFIG = [
  {
    step: 1,
    label: 'Step One',
    title: 'Who is this for?',
    subtitle: 'Tell me about the two of you',
  },
  {
    step: 2,
    label: 'Step Two',
    title: 'A precious memory',
    subtitle: 'Share a moment that defines you',
  },
  {
    step: 3,
    label: 'Step Three',
    title: 'Words from your heart',
    subtitle: 'What would you like them to know?',
  },
]

function ProgressBar({ step }: { step: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 40 }}>
      {[1, 2, 3].map(s => (
        <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{
            width: s === step ? 36 : 28,
            height: s === step ? 36 : 28,
            borderRadius: '50%',
            background: s < step
              ? 'var(--gold)'
              : s === step
              ? 'linear-gradient(135deg, var(--gold), var(--gold-light))'
              : 'rgba(255,255,255,0.06)',
            border: s === step ? '2px solid var(--gold-light)' : s < step ? '2px solid var(--gold)' : '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.4s ease',
            boxShadow: s === step ? '0 0 20px rgba(201,168,76,0.4)' : 'none',
          }}>
            {s < step ? (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7l3.5 3.5L12 3" stroke="#1a1006" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <span style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '0.8rem',
                fontWeight: 700,
                color: s === step ? '#1a1006' : 'var(--text-faint)',
              }}>{s}</span>
            )}
          </div>
          {s < 3 && (
            <div style={{
              width: 48,
              height: 1,
              background: s < step
                ? 'linear-gradient(90deg, var(--gold), var(--gold-light))'
                : 'var(--border)',
              transition: 'background 0.4s ease',
            }} />
          )}
        </div>
      ))}
    </div>
  )
}

function SetupPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [visible, setVisible] = useState(false)
  const [data, setData] = useState<SetupData>({
    partnerName: '',
    yourName: '',
    memory: '',
    message: '',
  })

  useEffect(() => {
    const saved = localStorage.getItem('proposal_setup')
    if (saved) {
      try { setData(JSON.parse(saved)) } catch {}
    }
    const t = setTimeout(() => setVisible(true), 80)
    return () => clearTimeout(t)
  }, [])

  const save = (updates: Partial<SetupData>) => {
    const next = { ...data, ...updates }
    setData(next)
    localStorage.setItem('proposal_setup', JSON.stringify(next))
  }

  const canProceed = () => {
    if (step === 1) return data.partnerName.trim() && data.yourName.trim()
    if (step === 2) return data.memory.trim().length >= 10
    if (step === 3) return data.message.trim().length >= 10
    return false
  }

  const next = () => {
    if (step < 3) {
      setVisible(false)
      setTimeout(() => {
        setStep(s => s + 1)
        setVisible(true)
      }, 300)
    } else {
      navigate({ to: '/game' })
    }
  }

  const back = () => {
    if (step > 1) {
      setVisible(false)
      setTimeout(() => {
        setStep(s => s - 1)
        setVisible(true)
      }, 300)
    } else {
      navigate({ to: '/' })
    }
  }

  const config = STEP_CONFIG[step - 1]

  return (
    <div className="page-wrap" style={{
      background: 'radial-gradient(ellipse 90% 70% at 30% 50%, #1a0d35 0%, #07050f 65%)',
      padding: '40px 20px',
    }}>
      <StarField count={90} />

      <div style={{
        position: 'absolute',
        width: 500, height: 500,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(196,96,122,0.05) 0%, transparent 70%)',
        bottom: '0%', left: '5%',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'relative',
        zIndex: 2,
        width: '100%',
        maxWidth: 520,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.35s ease, transform 0.35s ease',
      }}>

        {/* Top label */}
        <p className="font-romantic" style={{
          textAlign: 'center',
          color: 'var(--gold)',
          fontSize: '0.85rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          marginBottom: 24,
        }}>
          {config.label}
        </p>

        <ProgressBar step={step} />

        <GlassCard className="" style={{ padding: '40px 36px 36px' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <h2 className="font-display" style={{
              fontSize: '1.9rem',
              fontWeight: 700,
              fontStyle: 'italic',
              color: 'var(--text-main)',
              marginBottom: 8,
            }}>
              {config.title}
            </h2>
            <p className="font-romantic" style={{
              fontSize: '1rem',
              color: 'var(--text-muted)',
              fontStyle: 'italic',
            }}>
              {config.subtitle}
            </p>
          </div>

          <div className="gold-divider" style={{ marginBottom: 32 }} />

          {/* Step 1 */}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <label style={{
                  display: 'block',
                  fontFamily: 'Lato, sans-serif',
                  fontSize: '0.75rem',
                  letterSpacing: '0.15em',
                  color: 'var(--gold)',
                  textTransform: 'uppercase',
                  marginBottom: 8,
                }}>
                  Their Name
                </label>
                <input
                  className="romantic-input"
                  placeholder="The one who holds your heart…"
                  value={data.partnerName}
                  onChange={e => save({ partnerName: e.target.value })}
                  autoFocus
                />
              </div>
              <div>
                <label style={{
                  display: 'block',
                  fontFamily: 'Lato, sans-serif',
                  fontSize: '0.75rem',
                  letterSpacing: '0.15em',
                  color: 'var(--gold)',
                  textTransform: 'uppercase',
                  marginBottom: 8,
                }}>
                  Your Name
                </label>
                <input
                  className="romantic-input"
                  placeholder="Your name…"
                  value={data.yourName}
                  onChange={e => save({ yourName: e.target.value })}
                />
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div>
              <label style={{
                display: 'block',
                fontFamily: 'Lato, sans-serif',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                color: 'var(--gold)',
                textTransform: 'uppercase',
                marginBottom: 8,
              }}>
                Our Favourite Memory
              </label>
              <textarea
                className="romantic-input"
                placeholder="The first time I knew… the moment we laughed until we cried… the night the stars felt close…"
                value={data.memory}
                onChange={e => save({ memory: e.target.value })}
                rows={5}
                style={{ resize: 'none' }}
                autoFocus
              />
              <p style={{
                marginTop: 8,
                fontSize: '0.78rem',
                color: 'var(--text-faint)',
                fontStyle: 'italic',
                fontFamily: 'Cormorant Garamond, serif',
              }}>
                At least 10 characters
              </p>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div>
              <label style={{
                display: 'block',
                fontFamily: 'Lato, sans-serif',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                color: 'var(--gold)',
                textTransform: 'uppercase',
                marginBottom: 8,
              }}>
                Your Message
              </label>
              <textarea
                className="romantic-input"
                placeholder={`Dear ${data.partnerName || 'my love'},\n\nEvery day with you is…`}
                value={data.message}
                onChange={e => save({ message: e.target.value })}
                rows={6}
                style={{ resize: 'none' }}
                autoFocus
              />
              <p style={{
                marginTop: 8,
                fontSize: '0.78rem',
                color: 'var(--text-faint)',
                fontStyle: 'italic',
                fontFamily: 'Cormorant Garamond, serif',
              }}>
                Speak from the heart — this is for them
              </p>
            </div>
          )}

          {/* Actions */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 36,
          }}>
            <button className="btn-ghost" onClick={back}>
              ← Back
            </button>
            <button
              className="btn-primary"
              onClick={next}
              disabled={!canProceed()}
              style={{
                opacity: canProceed() ? 1 : 0.4,
                cursor: canProceed() ? 'pointer' : 'not-allowed',
              }}
            >
              {step === 3 ? 'Enter the Garden ✦' : 'Continue →'}
            </button>
          </div>
        </GlassCard>

        {/* Romantic footer note */}
        <p className="font-romantic" style={{
          textAlign: 'center',
          marginTop: 24,
          fontSize: '0.9rem',
          color: 'var(--text-faint)',
          fontStyle: 'italic',
        }}>
          Everything you share stays only on this page
        </p>
      </div>
    </div>
  )
}
