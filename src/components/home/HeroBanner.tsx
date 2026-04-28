'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const SLIDES = [
  {
    title: 'File Your ITR for AY 2024-25',
    subtitle: 'Simple, Fast, and Secure e-Filing. Due Date: 31st July 2025',
    cta: 'File Now',
    href: '/register',
    bg: 'from-[#003580] via-[#0052A5] to-[#003580]',
    accent: '#F7941D',
  },
  {
    title: 'e-Pay Tax Seamlessly',
    subtitle: 'Pay Advance Tax, Self Assessment Tax & TDS through net banking',
    cta: 'Pay Tax',
    href: '/register',
    bg: 'from-[#1a6b6b] via-[#0e9898] to-[#1a6b6b]',
    accent: '#F9A825',
  },
  {
    title: 'Check Your Refund Status',
    subtitle: 'Track real-time status of your income tax refund',
    cta: 'Check Now',
    href: '/register',
    bg: 'from-[#4a1a8b] via-[#6b2fc1] to-[#4a1a8b]',
    accent: '#F7941D',
  },
]

export default function HeroBanner() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % SLIDES.length), 5000)
    return () => clearInterval(timer)
  }, [])

  const slide = SLIDES[current]

  return (
    <div className={`relative bg-gradient-to-r ${slide.bg} text-white overflow-hidden`}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <div
            className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: slide.accent + '33', color: slide.accent, border: `1px solid ${slide.accent}` }}
          >
            AY 2024-25 — Educational Simulation
          </div>
          <h1 className="text-3xl md:text-5xl font-black leading-tight tracking-tight mb-4">
            {slide.title}
          </h1>
          <p className="text-lg text-blue-100 mb-8 leading-relaxed">{slide.subtitle}</p>
          <div className="flex gap-3">
            <Link
              href={slide.href}
              className={cn(buttonVariants({ size: 'lg' }), 'text-white font-semibold border-0 transition-transform duration-150 hover:scale-105')}
              style={{ backgroundColor: slide.accent }}
            >
              {slide.cta}
            </Link>
            <Link href="/help" className={cn(buttonVariants({ size: 'lg', variant: 'outline' }), 'border-white text-white hover:bg-white/10 transition-colors duration-150')}>
              Learn More
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <button
        onClick={() => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors duration-150"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => setCurrent((c) => (c + 1) % SLIDES.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors duration-150"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${i === current ? 'bg-white w-6' : 'bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  )
}
