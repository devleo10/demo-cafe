'use client'

import React, { useState, FormEvent } from 'react'
import { X, Calendar, Clock, Users, Phone, Mail, User } from 'lucide-react'
import Button from './Button'
import Input from './Input'
import Textarea from './Textarea'
import { wobblyBorders } from '@/lib/design-tokens'

interface ReservationModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    specialRequests: '',
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  if (!isOpen) return null

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    console.log('Reservation submitted:', formData)
    
    setIsSubmitting(false)
    setSubmitSuccess(true)
    
    // Reset form after 2 seconds
    setTimeout(() => {
      setSubmitSuccess(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        specialRequests: '',
      })
      onClose()
    }, 2000)
  }

  // Get today's date in YYYY-MM-DD format for min date
  const today = new Date().toISOString().split('T')[0]
  
  // Get available time slots (every 30 minutes from 7am to 8pm)
  const timeSlots = []
  for (let hour = 7; hour < 20; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
      timeSlots.push(timeString)
    }
  }

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" />
      
      {/* Modal */}
      <div 
        className="relative bg-background border-4 border-foreground shadow-hard-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        style={{ borderRadius: wobblyBorders.lg }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 border-2 border-foreground flex items-center justify-center hover:bg-accent hover:text-white transition-colors z-10"
          style={{ borderRadius: wobblyBorders.sm }}
          aria-label="Close modal"
        >
          <X size={24} strokeWidth={2.5} />
        </button>

        {/* Header */}
        <div className="p-6 md:p-8 border-b-2 border-foreground" style={{ borderBottomStyle: 'dashed' }}>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-accent border-2 border-foreground flex items-center justify-center"
              style={{ borderRadius: '50%' }}
            >
              <Calendar size={32} strokeWidth={2.5} className="text-white" />
            </div>
            <div>
              <h2 className="font-heading text-3xl md:text-4xl">Reserve a Table</h2>
              <p className="font-body text-lg text-foreground/70">Book your spot at The Sketchy Bean</p>
            </div>
          </div>
        </div>

        {/* Form */}
        {!submitSuccess ? (
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative">
                <User size={20} strokeWidth={2.5} className="absolute left-4 top-12 text-foreground/40" />
                <Input
                  label="Full Name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="pl-12"
                  placeholder="Your name"
                />
              </div>
              
              <div className="relative">
                <Mail size={20} strokeWidth={2.5} className="absolute left-4 top-12 text-foreground/40" />
                <Input
                  label="Email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="pl-12"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative">
                <Phone size={20} strokeWidth={2.5} className="absolute left-4 top-12 text-foreground/40" />
                <Input
                  label="Phone Number"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="pl-12"
                  placeholder="(555) 123-4567"
                />
              </div>
              
              <div className="relative">
                <Users size={20} strokeWidth={2.5} className="absolute left-4 top-12 text-foreground/40" />
                <div className="w-full">
                  <label className="block font-body text-lg md:text-xl mb-2 text-foreground">
                    Number of Guests
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border-2 border-foreground px-4 py-3 pl-12 font-body text-base md:text-xl focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none transition-all duration-100"
                    style={{ borderRadius: wobblyBorders.base }}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative">
                <Calendar size={20} strokeWidth={2.5} className="absolute left-4 top-12 text-foreground/40" />
                <Input
                  label="Date"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  min={today}
                  className="pl-12"
                />
              </div>
              
              <div className="relative">
                <Clock size={20} strokeWidth={2.5} className="absolute left-4 top-12 text-foreground/40" />
                <div className="w-full">
                  <label className="block font-body text-lg md:text-xl mb-2 text-foreground">
                    Time
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border-2 border-foreground px-4 py-3 pl-12 font-body text-base md:text-xl focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none transition-all duration-100"
                    style={{ borderRadius: wobblyBorders.base }}
                  >
                    <option value="">Select time</option>
                    {timeSlots.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <Textarea
              label="Special Requests (Optional)"
              name="specialRequests"
              value={formData.specialRequests}
              onChange={handleChange}
              rows={3}
              placeholder="Dietary restrictions, celebration, seating preferences..."
            />

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={onClose}
                className="flex-1"
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                className="flex-1"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Confirm Reservation'}
              </Button>
            </div>
          </form>
        ) : (
          <div className="p-6 md:p-8 text-center">
            <div className="w-24 h-24 bg-accent border-2 border-foreground flex items-center justify-center mx-auto mb-6"
              style={{ borderRadius: '50%' }}
            >
              <Calendar size={48} strokeWidth={2.5} className="text-white" />
            </div>
            <h3 className="font-heading text-3xl md:text-4xl mb-4">Reservation Confirmed!</h3>
            <p className="font-body text-lg md:text-xl text-foreground/70 mb-6">
              We've received your reservation request. We'll send you a confirmation email shortly.
            </p>
            <p className="font-body text-base text-foreground/60">
              See you at The Sketchy Bean!
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

