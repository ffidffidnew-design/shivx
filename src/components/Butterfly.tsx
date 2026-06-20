import React, { useEffect, useRef, useState } from 'react'

export interface ButterflyData {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  color: string
  wingColor: string
  letter: string
  caught: boolean
  size: number
  wobble: number
  wobbleSpeed: number
}

const COLORS = [
  { body: '#c9a84c', wing: 'rgba(232, 201, 122, 0.9)' },
  { body: '#c4607a', wing: 'rgba(232, 137, 159, 0.9)' },
  { body: '#8b7fc8', wing: 'rgba(176, 168, 220, 0.9)' },
  { body: '#5fa8c0', wing: 'rgba(144, 196, 218, 0.9)' },
  { body: '#c9a84c', wing: 'rgba(245, 228, 176, 0.9)' },
]

function ButterflySprite({
  x, y, size, color, wingColor, flap, caught,
}: {
  x: number; y: number; size: number
  color: string; wingColor: string; flap: number; caught: boolean
}) {
  const ws = size * 1.4
  const body = size * 0.35
  const leftAngle = Math.sin(flap) * 50
  const rightAngle = -Math.sin(flap) * 50

  if (caught) return null

  return (
    <g transform={`translate(${x}, ${y})`} style={{ cursor: 'pointer' }}>
      {/* Left wings */}
      <g transform={`rotateY(${leftAngle}deg)`} style={{ transformOrigin: `${x}px ${y}px`, transformBox: 'fill-box' }}>
        <ellipse cx={-ws * 0.55} cy={-size * 0.2} rx={ws * 0.55} ry={size * 0.45} fill={wingColor} stroke={color} strokeWidth="0.8" opacity="0.92" />
        <ellipse cx={-ws * 0.35} cy={size * 0.25} rx={ws * 0.3} ry={size * 0.28} fill={wingColor} stroke={color} strokeWidth="0.6" opacity="0.8" />
      </g>
      {/* Right wings */}
      <g transform={`rotateY(${rightAngle}deg)`} style={{ transformOrigin: `${x}px ${y}px`, transformBox: 'fill-box' }}>
        <ellipse cx={ws * 0.55} cy={-size * 0.2} rx={ws * 0.55} ry={size * 0.45} fill={wingColor} stroke={color} strokeWidth="0.8" opacity="0.92" />
        <ellipse cx={ws * 0.35} cy={size * 0.25} rx={ws * 0.3} ry={size * 0.28} fill={wingColor} stroke={color} strokeWidth="0.6" opacity="0.8" />
      </g>
      {/* Body */}
      <ellipse cx={0} cy={0} rx={body * 0.5} ry={size * 0.55} fill={color} />
      {/* Head */}
      <circle cx={0} cy={-size * 0.58} r={body * 0.4} fill={color} />
      {/* Antennae */}
      <line x1={-body * 0.2} y1={-size * 0.7} x2={-body * 0.9} y2={-size * 1.1} stroke={color} strokeWidth="0.7" />
      <circle cx={-body * 0.9} cy={-size * 1.1} r={1.5} fill={color} />
      <line x1={body * 0.2} y1={-size * 0.7} x2={body * 0.9} y2={-size * 1.1} stroke={color} strokeWidth="0.7" />
      <circle cx={body * 0.9} cy={-size * 1.1} r={1.5} fill={color} />
      {/* Wing patterns */}
      <ellipse cx={-ws * 0.45} cy={-size * 0.18} rx={ws * 0.22} ry={size * 0.2} fill="rgba(255,255,255,0.12)" />
      <ellipse cx={ws * 0.45} cy={-size * 0.18} rx={ws * 0.22} ry={size * 0.2} fill="rgba(255,255,255,0.12)" />
    </g>
  )
}

interface ButterflyCanvasProps {
  butterflies: ButterflyData[]
  onCatch: (id: number) => void
  width: number
  height: number
}

export function ButterflyCanvas({ butterflies, onCatch, width, height }: ButterflyCanvasProps) {
  const [flapTime, setFlapTime] = useState(0)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    let t = 0
    const tick = () => {
      t += 0.18
      setFlapTime(t)
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <svg
      width={width}
      height={height}
      style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
    >
      {butterflies.map(b => (
        <g
          key={b.id}
          onClick={() => onCatch(b.id)}
          style={{ cursor: b.caught ? 'default' : 'pointer' }}
        >
          {!b.caught && (
            <>
              {/* Invisible click target */}
              <circle cx={b.x} cy={b.y} r={b.size * 2} fill="transparent" />
              <ButterflySprite
                x={b.x}
                y={b.y}
                size={b.size}
                color={b.color}
                wingColor={b.wingColor}
                flap={flapTime * b.wobbleSpeed + b.wobble}
                caught={b.caught}
              />
              {/* Letter hint above butterfly */}
              <text
                x={b.x}
                y={b.y - b.size * 1.5}
                textAnchor="middle"
                fill="rgba(245, 228, 176, 0.7)"
                fontSize={b.size * 0.9}
                fontFamily="Playfair Display, serif"
                fontWeight="700"
                style={{ pointerEvents: 'none', userSelect: 'none' }}
              >
                {b.letter}
              </text>
            </>
          )}
        </g>
      ))}
    </svg>
  )
}
