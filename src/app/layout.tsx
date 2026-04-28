import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import DisclaimerBanner from '@/components/layout/DisclaimerBanner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ITD EduSim — Income Tax Education Portal',
  description: 'Educational simulation of the Indian Income Tax e-Filing portal for student training.',
  robots: 'noindex, nofollow',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <DisclaimerBanner />
        {children}
      </body>
    </html>
  )
}
