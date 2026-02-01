import type { Metadata } from 'next'
import { Permanent_Marker, Gloria_Hallelujah } from 'next/font/google'
import { ReservationProvider } from '@/contexts/ReservationContext'
import './globals.css'

const permanentMarker = Permanent_Marker({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-heading',
})

const gloriaHallelujah = Gloria_Hallelujah({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: 'The Sketchy Bean - Hand-Drawn Cafe',
  description: 'A cozy cafe where every cup tells a story',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${permanentMarker.variable} ${gloriaHallelujah.variable} font-body antialiased`}>
        <ReservationProvider>
          {children}
        </ReservationProvider>
      </body>
    </html>
  )
}

