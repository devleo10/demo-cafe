'use client'

import Navigation from '@/components/Navigation'
import Button from '@/components/Button'
import Card from '@/components/Card'
import Input from '@/components/Input'
import Textarea from '@/components/Textarea'
import ReservationModal from '@/components/ReservationModal'
import { useReservation } from '@/contexts/ReservationContext'
import Image from 'next/image'
import { ArrowRight, Coffee, Clock, MapPin, Calendar, Users, Star, Phone, Mail, Instagram, Facebook } from 'lucide-react'

export default function Home() {
  const { isOpen, openModal, closeModal } = useReservation()

  return (
    <main className="min-h-screen">
      <Navigation />
      <ReservationModal isOpen={isOpen} onClose={closeModal} />
      
      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <h1 className="font-heading text-4xl md:text-6xl mb-6 leading-tight">
                Welcome to{' '}
                <span className="inline-block rotate-2 animate-bounce" style={{ animationDuration: '3s' }}>The Sketchy Bean</span>
              </h1>
              <p className="font-body text-lg md:text-xl mb-8 text-foreground/80">
                Where every cup is handcrafted with love and every corner tells a story. 
                Come sketch your day with us!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="primary">
                  View Menu
                </Button>
                <Button variant="secondary" onClick={openModal}>
                  Reserve Table
                </Button>
              </div>
              
              {/* Hand-drawn arrow decoration */}
              <div className="hidden md:block absolute -right-8 top-1/2 -translate-y-1/2 rotate-12">
                <svg width="120" height="80" viewBox="0 0 120 80" className="text-foreground">
                  <path
                    d="M10 40 Q30 20, 50 40 T90 40"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="5,5"
                  />
                  <path
                    d="M85 30 L95 40 L85 50"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                  />
                </svg>
              </div>
            </div>
            
            <div className="relative">
              {/* Hero cafe image */}
              <div 
                className="bg-muted border-4 border-foreground shadow-hard-lg relative overflow-hidden"
                style={{ borderRadius: '305px 35px 285px 35px / 35px 285px 35px 305px' }}
              >
                <div className="aspect-square relative">
                  <Image
                    src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=800&fit=crop&q=80"
                    alt="Cozy cafe with coffee cups, pastries, and warm atmosphere"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Overlay for hand-drawn effect */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
                </div>
                
                {/* Corner frame marks */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-foreground z-10" />
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-foreground z-10" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-foreground z-10" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-foreground z-10" />
              </div>
              
              {/* Bouncing decorative circle */}
              <div className="hidden md:block absolute -bottom-4 -right-4 w-16 h-16 bg-accent border-2 border-foreground rounded-full animate-bounce z-10" 
                style={{ animationDuration: '3s' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* About/Story Section */}
      <section id="about" className="py-20 px-6 bg-white/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl mb-4">Our Story</h2>
            <div className="w-24 h-1 bg-accent mx-auto" style={{ borderRadius: '2px' }} />
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <Card rotation={-1}>
              <p className="font-body text-lg md:text-xl leading-relaxed mb-4">
                <span className="text-4xl md:text-5xl font-heading float-left mr-2 leading-none">W</span>
                e started as a simple dream: create a space where creativity flows as freely as our coffee. 
                Every morning, we hand-select our beans, roast them to perfection, and serve them with a side of 
                inspiration.
              </p>
              <p className="font-body text-lg md:text-xl leading-relaxed">
                Our walls are covered with local art, our tables are filled with sketchbooks, and our baristas 
                know your name. This isn't just a cafe—it's a community.
              </p>
            </Card>
            
            <Card rotation={1} decoration="tape">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-secondary border-2 border-foreground flex items-center justify-center"
                    style={{ borderRadius: '50%' }}
                  >
                    <Coffee size={24} strokeWidth={2.5} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl">Fresh Roasted Daily</h3>
                    <p className="font-body text-base">Single-origin beans from around the world</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent border-2 border-foreground flex items-center justify-center"
                    style={{ borderRadius: '50%' }}
                  >
                    <Users size={24} strokeWidth={2.5} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl">Community Hub</h3>
                    <p className="font-body text-base">Events, workshops, and local meetups</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-post-it border-2 border-foreground flex items-center justify-center"
                    style={{ borderRadius: '50%' }}
                  >
                    <Star size={24} strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl">Artisanal Pastries</h3>
                    <p className="font-body text-base">Baked fresh every morning</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 bg-white/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl mb-4">How It Works</h2>
            <div className="w-24 h-1 bg-accent mx-auto" style={{ borderRadius: '2px' }} />
          </div>
          
          <div className="relative">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  step: '1', 
                  title: 'Walk In', 
                  desc: 'Come on in! No reservation needed for most tables. Find your favorite spot and get comfortable.',
                  icon: MapPin
                },
                { 
                  step: '2', 
                  title: 'Order & Enjoy', 
                  desc: 'Browse our menu, order at the counter, and we\'ll bring your drinks right to your table.',
                  icon: Coffee
                },
                { 
                  step: '3', 
                  title: 'Stay Awhile', 
                  desc: 'Work, read, sketch, or chat. We\'re here to make you feel at home. Stay as long as you like!',
                  icon: Clock
                },
              ].map((item, idx) => {
                const Icon = item.icon
                return (
                  <div key={idx} className="relative">
                    <Card rotation={idx % 2 === 0 ? 1 : -1} className="text-center">
                      <div className="w-16 h-16 md:w-20 md:h-20 bg-accent border-2 border-foreground flex items-center justify-center mx-auto mb-4 relative z-10"
                        style={{ borderRadius: '50%' }}
                      >
                        <span className="font-heading text-3xl md:text-4xl text-white">{item.step}</span>
                      </div>
                      <Icon size={32} strokeWidth={2.5} className="text-secondary mx-auto mb-3" />
                      <h3 className="font-heading text-2xl mb-3">{item.title}</h3>
                      <p className="font-body text-base md:text-lg text-foreground/70">{item.desc}</p>
                    </Card>
                    
                    {/* Squiggly connecting line (desktop only) */}
                    {idx < 2 && (
                      <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0 z-0">
                        <svg width="32" height="40" viewBox="0 0 32 40" className="text-foreground/30">
                          <path
                            d="M0 20 Q8 10, 16 20 T32 20"
                            stroke="currentColor"
                            strokeWidth="2"
                            fill="none"
                            strokeDasharray="3,3"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
            
            {/* Squiggly connecting line across all steps (desktop only) */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0 z-0 pointer-events-none">
              <svg width="100%" height="40" viewBox="0 0 1000 40" preserveAspectRatio="none" className="text-foreground/20">
                <path
                  d="M50 20 Q200 10, 350 20 T650 20 T950 20"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="4,4"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Highlights Section */}
      <section id="menu" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl mb-4">Menu Highlights</h2>
            <div className="w-24 h-1 bg-accent mx-auto" style={{ borderRadius: '2px' }} />
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Espresso', price: '$3.50', desc: 'Rich, bold, and perfectly balanced' },
              { name: 'Cappuccino', price: '$4.50', desc: 'Steamed milk foam meets espresso' },
              { name: 'Matcha Latte', price: '$5.00', desc: 'Creamy, earthy, and energizing' },
              { name: 'Cold Brew', price: '$4.00', desc: 'Smooth and refreshing, 12-hour steep' },
              { name: 'Croissant', price: '$3.50', desc: 'Buttery, flaky, and fresh daily' },
              { name: 'Avocado Toast', price: '$8.50', desc: 'Sourdough, avocado, and poached egg' },
            ].map((item, idx) => (
              <Card key={idx} rotation={idx % 2 === 0 ? 1 : -1} decoration={idx === 2 ? 'tack' : 'none'}>
                <div className="text-center">
                  <h3 className="font-heading text-2xl md:text-3xl mb-2">{item.name}</h3>
                  <p className="font-body text-lg mb-3 text-foreground/70">{item.desc}</p>
                  <p className="font-heading text-xl text-accent">{item.price}</p>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="primary">
              View Full Menu
            </Button>
          </div>
        </div>
      </section>

      {/* Location & Hours Section */}
      <section id="hours" className="py-20 px-6 bg-white/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl mb-4">Visit Us</h2>
            <div className="w-24 h-1 bg-accent mx-auto" style={{ borderRadius: '2px' }} />
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card rotation={-1}>
              <div className="flex items-start gap-4 mb-6">
                <MapPin size={32} strokeWidth={2.5} className="text-accent flex-shrink-0" />
                <div>
                  <h3 className="font-heading text-2xl mb-2">Location</h3>
                  <p className="font-body text-lg">
                    123 Sketch Street<br />
                    Creative District, CA 90210
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone size={32} strokeWidth={2.5} className="text-secondary flex-shrink-0" />
                <div>
                  <h3 className="font-heading text-2xl mb-2">Phone</h3>
                  <p className="font-body text-lg">(555) 123-4567</p>
                </div>
              </div>
            </Card>
            
            <Card rotation={1} decoration="tape">
              <div className="flex items-start gap-4 mb-4">
                <Clock size={32} strokeWidth={2.5} className="text-accent flex-shrink-0" />
                <div className="w-full">
                  <h3 className="font-heading text-2xl mb-4">Hours</h3>
                  <div className="space-y-2 font-body text-lg">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span className="font-heading">7am - 7pm</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span className="font-heading">8am - 8pm</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="font-heading">9am - 5pm</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl mb-4">What People Say</h2>
            <div className="w-24 h-1 bg-accent mx-auto" style={{ borderRadius: '2px' }} />
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { 
                text: 'Best coffee in town! The atmosphere is perfect for getting work done or catching up with friends.',
                author: 'Sarah M.',
                rating: 5
              },
              { 
                text: 'I love the hand-drawn aesthetic and the friendly staff. This place feels like home.',
                author: 'Mike T.',
                rating: 5
              },
            ].map((testimonial, idx) => (
              <Card key={idx} rotation={idx % 2 === 0 ? -1 : 1} variant="post-it">
                <div className="relative">
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={20} strokeWidth={2.5} className="fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="font-body text-lg md:text-xl mb-4 italic">"{testimonial.text}"</p>
                  <p className="font-heading text-xl">— {testimonial.author}</p>
                  
                  {/* Speech bubble tail */}
                  <div className="absolute -bottom-4 left-8 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-post-it" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Events/Special Offers Section */}
      <section id="events" className="py-20 px-6 bg-white/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl mb-4">Events & Specials</h2>
            <div className="w-24 h-1 bg-accent mx-auto" style={{ borderRadius: '2px' }} />
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card rotation={-1} decoration="tack">
              <div className="flex items-start gap-4">
                <Calendar size={32} strokeWidth={2.5} className="text-accent flex-shrink-0" />
                <div>
                  <h3 className="font-heading text-2xl mb-2">Open Mic Night</h3>
                  <p className="font-body text-lg mb-2">Every Friday, 7pm - 9pm</p>
                  <p className="font-body text-base text-foreground/70">
                    Share your poetry, music, or stories in our cozy space. Free entry, just bring your creativity!
                  </p>
                </div>
              </div>
            </Card>
            
            <Card rotation={1} variant="post-it">
              <div className="flex items-start gap-4">
                <Star size={32} strokeWidth={2.5} className="text-accent flex-shrink-0" />
                <div>
                  <h3 className="font-heading text-2xl mb-2">Happy Hour</h3>
                  <p className="font-body text-lg mb-2">Weekdays, 3pm - 5pm</p>
                  <p className="font-body text-base text-foreground/70">
                    20% off all drinks and pastries. Perfect time to unwind after work!
                  </p>
                </div>
              </div>
            </Card>
            
            <Card rotation={1} decoration="tape">
              <div className="flex items-start gap-4">
                <Users size={32} strokeWidth={2.5} className="text-secondary flex-shrink-0" />
                <div>
                  <h3 className="font-heading text-2xl mb-2">Art Workshop</h3>
                  <p className="font-body text-lg mb-2">First Saturday of each month</p>
                  <p className="font-body text-base text-foreground/70">
                    Learn sketching techniques from local artists. All skill levels welcome!
                  </p>
                </div>
              </div>
            </Card>
            
            <Card rotation={-1} variant="post-it">
              <div className="flex items-start gap-4">
                <Coffee size={32} strokeWidth={2.5} className="text-accent flex-shrink-0" />
                <div>
                  <h3 className="font-heading text-2xl mb-2">Loyalty Program</h3>
                  <p className="font-body text-lg mb-2">Buy 9, Get 1 Free</p>
                  <p className="font-body text-base text-foreground/70">
                    Collect stamps on our hand-drawn loyalty card. Your 10th drink is on us!
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact/Reservations Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl mb-4">Get in Touch</h2>
            <div className="w-24 h-1 bg-accent mx-auto" style={{ borderRadius: '2px' }} />
          </div>
          
          <Card rotation={0}>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input label="Name" type="text" placeholder="Your name" required />
                <Input label="Email" type="email" placeholder="your@email.com" required />
              </div>
              <Input label="Subject" type="text" placeholder="What's this about?" required />
              <Textarea label="Message" rows={5} placeholder="Tell us what's on your mind..." required />
              <Button variant="primary" type="submit" className="w-full md:w-auto">
                Send Message
              </Button>
            </form>
          </Card>
          
          <div className="mt-8 text-center">
            <div className="flex justify-center gap-6 mb-4">
              <a href="tel:+15551234567" className="flex items-center gap-2 font-body text-lg hover:text-accent transition-colors">
                <Phone size={24} strokeWidth={2.5} />
                <span>(555) 123-4567</span>
              </a>
              <a href="mailto:hello@sketchybean.com" className="flex items-center gap-2 font-body text-lg hover:text-accent transition-colors">
                <Mail size={24} strokeWidth={2.5} />
                <span>hello@sketchybean.com</span>
              </a>
            </div>
            <div className="flex justify-center gap-4">
              <a href="#" className="w-12 h-12 border-2 border-foreground flex items-center justify-center hover:bg-accent hover:text-white transition-colors"
                style={{ borderRadius: '50%' }}
              >
                <Instagram size={24} strokeWidth={2.5} />
              </a>
              <a href="#" className="w-12 h-12 border-2 border-foreground flex items-center justify-center hover:bg-secondary hover:text-white transition-colors"
                style={{ borderRadius: '50%' }}
              >
                <Facebook size={24} strokeWidth={2.5} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t-2 border-foreground bg-white/50">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-heading text-2xl mb-4">The Sketchy Bean</h3>
              <p className="font-body text-base text-foreground/70">
                Where creativity meets coffee. Come sketch your day with us!
              </p>
            </div>
            <div>
              <h3 className="font-heading text-xl mb-4">Quick Links</h3>
              <ul className="space-y-2 font-body">
                <li><a href="#menu" className="hover:text-accent transition-colors hover:line-through">Menu</a></li>
                <li><a href="#about" className="hover:text-accent transition-colors hover:line-through">Our Story</a></li>
                <li><a href="#hours" className="hover:text-accent transition-colors hover:line-through">Hours</a></li>
                <li><a href="#events" className="hover:text-accent transition-colors hover:line-through">Events</a></li>
                <li><a href="#contact" className="hover:text-accent transition-colors hover:line-through">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-xl mb-4">Connect</h3>
              <div className="space-y-2 font-body text-base">
                <p>123 Sketch Street</p>
                <p>Creative District, CA 90210</p>
                <p className="mt-4">(555) 123-4567</p>
                <p>hello@sketchybean.com</p>
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t-2 border-foreground" style={{ borderTopStyle: 'dashed' }}>
            <p className="font-body text-base text-foreground/60">
              © {new Date().getFullYear()} The Sketchy Bean. Hand-drawn with love.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}

