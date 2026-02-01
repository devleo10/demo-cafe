'use client'

import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Button from './Button'
import { useReservation } from '@/contexts/ReservationContext'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { openModal } = useReservation()

  const navLinks = [
    { href: '#menu', label: 'Menu' },
    { href: '#about', label: 'Our Story' },
    { href: '#hours', label: 'Hours' },
    { href: '#events', label: 'Events' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b-2 border-foreground">
      <div className="max-w-5xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#" className="font-heading text-2xl md:text-3xl text-foreground hover:rotate-1 transition-transform duration-100">
            The Sketchy Bean
          </a>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-lg relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-200" 
                  style={{ borderRadius: '2px' }}
                />
              </a>
            ))}
            <Button variant="primary" className="ml-4" onClick={openModal}>
              Reserve Table
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div 
            className="md:hidden mt-4 pb-4 border-t-2 border-foreground pt-4"
            style={{ borderTopStyle: 'dashed' }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block font-body text-xl py-2 hover:text-accent transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-4">
              <Button variant="primary" className="w-full" onClick={openModal}>
                Reserve Table
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

