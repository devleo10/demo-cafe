import React from 'react'
import { wobblyBorders } from '@/lib/design-tokens'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  children: React.ReactNode
}

export default function Button({ 
  variant = 'primary', 
  children, 
  className = '',
  ...props 
}: ButtonProps) {
  const baseClasses = `
    font-body text-lg md:text-2xl font-normal
    px-8 py-4 h-12 md:h-14
    border-[3px] border-foreground
    shadow-hard
    transition-all duration-100
    hover:shadow-hard-sm hover:translate-x-[2px] hover:translate-y-[2px]
    active:shadow-none active:translate-x-[4px] active:translate-y-[4px]
    ${variant === 'primary' 
      ? 'bg-white text-foreground hover:bg-accent hover:text-white' 
      : 'bg-muted text-foreground hover:bg-secondary hover:text-white'
    }
  `
  
  return (
    <button
      className={`${baseClasses} ${className}`}
      style={{ borderRadius: wobblyBorders.base }}
      {...props}
    >
      {children}
    </button>
  )
}

