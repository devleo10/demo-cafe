import React from 'react'
import { wobblyBorders } from '@/lib/design-tokens'

interface CardProps {
  children: React.ReactNode
  className?: string
  decoration?: 'tape' | 'tack' | 'none'
  variant?: 'default' | 'post-it'
  rotation?: number
}

export default function Card({ 
  children, 
  className = '',
  decoration = 'none',
  variant = 'default',
  rotation = 0
}: CardProps) {
  const baseClasses = `
    relative
    bg-white border-2 border-foreground
    shadow-hard-subtle
    p-6 md:p-8
    transition-transform duration-100
    hover:rotate-1
    ${variant === 'post-it' ? 'bg-post-it' : ''}
  `
  
  return (
    <div
      className={`${baseClasses} ${className}`}
      style={{ 
        borderRadius: wobblyBorders.md,
        transform: rotation !== 0 ? `rotate(${rotation}deg)` : undefined
      }}
    >
      {decoration === 'tape' && (
        <div 
          className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-6 bg-muted/60 -rotate-1"
          style={{ borderRadius: wobblyBorders.sm }}
        />
      )}
      {decoration === 'tack' && (
        <div 
          className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-accent rounded-full border-2 border-foreground"
        />
      )}
      {children}
    </div>
  )
}

