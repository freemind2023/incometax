'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronDown, LogIn, UserPlus } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import NotificationBar from './NotificationBar'

const NAV_ITEMS = [
  {
    label: 'Individual / HUF',
    children: ['ITR Filing', 'Tax Payments', 'Refund Status', 'AIS / Form 26AS', 'e-Verify Return'],
  },
  {
    label: 'Company',
    children: ['ITR-6 Filing', 'TDS/TCS', 'Advance Tax', 'Tax Audit'],
  },
  {
    label: 'Non-Company',
    children: ['Partnership Firm', 'LLP', 'Trust / NGO', 'AOP / BOI'],
  },
  {
    label: 'Tax Professionals',
    children: ['CA Services', 'e-Return Intermediary', 'Bulk Filing'],
  },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  return (
    <header>
      <NotificationBar />
      <div className="bg-[#003580] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center overflow-hidden p-0.5 flex-shrink-0">
                <img src="/logo.png" alt="Practical Eduskills" className="w-full h-full object-contain" />
              </div>
              <div>
                <div className="font-bold text-sm leading-tight">Income Tax Department</div>
                <div className="text-[10px] text-blue-200 leading-tight">Educational Simulation — Practical Eduskills</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link href="/" className="px-3 py-2 text-sm hover:bg-[#0052A5] rounded transition-colors duration-150">Home</Link>
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button className="flex items-center gap-1 px-3 py-2 text-sm hover:bg-[#0052A5] rounded transition-colors duration-150">
                    {item.label}
                    <ChevronDown className="w-3 h-3" />
                  </button>
                  {openDropdown === item.label && (
                    <div className="absolute top-full left-0 bg-white text-gray-800 shadow-xl rounded-b min-w-48 z-50 border-t-2 border-[#F7941D]">
                      {item.children.map((child) => (
                        <Link key={child} href="#" className="block px-4 py-2 text-sm hover:bg-gray-50 transition-colors duration-150">
                          {child}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link href="/downloads" className="px-3 py-2 text-sm hover:bg-[#0052A5] rounded transition-colors duration-150">Downloads</Link>
              <Link href="/help" className="px-3 py-2 text-sm hover:bg-[#0052A5] rounded transition-colors duration-150">Help</Link>
            </nav>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center gap-2">
              <Link href="/login" className={cn(buttonVariants({ size: 'sm' }), 'bg-[#F7941D] hover:bg-[#E07B10] text-white border-0 transition-colors duration-150')}>
                <LogIn className="w-4 h-4 mr-1" />
                Login
              </Link>
              <Link href="/register" className={cn(buttonVariants({ size: 'sm', variant: 'outline' }), 'border-white text-white hover:bg-white hover:text-[#003580] transition-colors duration-150')}>
                <UserPlus className="w-4 h-4 mr-1" />
                Register
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 hover:bg-[#0052A5] rounded transition-colors duration-150"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#002060] border-t border-[#0052A5] px-4 pb-4">
            <div className="flex gap-2 pt-3 pb-2">
              <Link href="/login" className={cn(buttonVariants({ size: 'sm' }), 'flex-1 bg-[#F7941D] hover:bg-[#E07B10] border-0 justify-center')}>Login</Link>
              <Link href="/register" className={cn(buttonVariants({ size: 'sm', variant: 'outline' }), 'flex-1 border-white text-white hover:bg-white hover:text-[#003580] justify-center')}>Register</Link>
            </div>
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="py-1">
                <div className="text-blue-200 text-xs font-semibold px-2 py-1">{item.label}</div>
                {item.children.map((child) => (
                  <Link key={child} href="#" className="block px-4 py-1.5 text-sm hover:text-[#F7941D] transition-colors duration-150">
                    {child}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
