import React from 'react'

interface MessageCardProps {
  title?: string
  body: string
  author?: string
  className?: string
}

export function MessageCard({ title, body, author, className = '' }: MessageCardProps) {
  return (
    <div
      className={`glass-card p-8 text-center ${className}`}
      style={{ maxWidth: 480, margin: '0 auto' }}
    >
      {title && (
        <h3
          className="font-display mb-4"
          style={{ fontSize: '1.4rem', color: 'var(--gold-light)', fontStyle: 'italic' }}
        >
          {title}
        </h3>
      )}
      <div className="gold-divider mb-6" />
      <p
        className="font-romantic"
        style={{
          fontSize: '1.2rem',
          lineHeight: 1.8,
          color: 'var(--text-main)',
          fontWeight: 300,
        }}
      >
        {body}
      </p>
      {author && (
        <>
          <div className="gold-divider mt-6 mb-4" />
          <p
            className="font-romantic"
            style={{ color: 'var(--gold)', fontSize: '1rem', letterSpacing: '0.12em' }}
          >
            — {author}
          </p>
        </>
      )}
    </div>
  )
}
