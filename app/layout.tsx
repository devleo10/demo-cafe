import type { Metadata } from 'next'
import { Kalam, Patrick_Hand } from 'next/font/google'
import './globals.css'

const kalam = Kalam({
  weight: '700',
  subsets: ['latin'],
  variable: '--font-heading',
})

const patrickHand = Patrick_Hand({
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
      <body className={`${kalam.variable} ${patrickHand.variable} font-body antialiased`}>
        {children}
      </body>
    </html>
  )
}

