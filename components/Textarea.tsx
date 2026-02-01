import React from 'react'
import { wobblyBorders } from '@/lib/design-tokens'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
}

export default function Textarea({ label, className = '', ...props }: TextareaProps) {
  const textareaClasses = `
    w-full
    bg-white border-2 border-foreground
    px-4 py-3
    font-body text-base md:text-xl
    placeholder:text-foreground/40
    focus:border-secondary focus:ring-2 focus:ring-secondary/20
    focus:outline-none
    transition-all duration-100
    resize-none
  `
  
  return (
    <div className="w-full">
      {label && (
        <label className="block font-body text-lg md:text-xl mb-2 text-foreground">
          {label}
        </label>
      )}
      <textarea
        className={`${textareaClasses} ${className}`}
        style={{ borderRadius: wobblyBorders.base }}
        {...props}
      />
    </div>
  )
}

