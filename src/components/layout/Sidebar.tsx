'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard, FileText, FolderOpen, BarChart3,
  CreditCard, Receipt, Bell, MessageSquare, Wallet,
  User, LogOut, ChevronLeft, ChevronRight, Menu
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'

const MENU_ITEMS = [
  { href: '/dashboard',      icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/file-return',    icon: FileText,         label: 'File Income Tax Return' },
  { href: '/view-returns',   icon: FolderOpen,       label: 'View Filed Returns' },
  { href: '/ais',            icon: BarChart3,        label: 'AIS / Form 26AS' },
  { href: '/e-pay-tax',      icon: CreditCard,       label: 'e-Pay Tax' },
  { href: '/challan',        icon: Receipt,          label: 'Challan Status' },
  { href: '/notices',        icon: Bell,             label: 'Notices & Letters' },
  { href: '/grievance',      icon: MessageSquare,    label: 'Grievance' },
  { href: '/refund-status',  icon: Wallet,           label: 'Refund Status' },
  { href: '/profile',        icon: User,             label: 'My Profile' },
]

interface SidebarProps {
  profile?: { full_name?: string | null; pan?: string | null } | null
}

export default function Sidebar({ profile }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* User Info */}
      <div className={cn('p-4 bg-[#002060] border-b border-[#0052A5]', collapsed && 'px-2')}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#F7941D] flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">
              {profile?.full_name?.[0] ?? 'U'}
            </span>
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <div className="text-white text-sm font-semibold truncate">
                {profile?.full_name ?? 'User'}
              </div>
              <div className="text-blue-300 text-xs truncate">
                PAN: {profile?.pan ?? '—'}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-2 overflow-y-auto">
        {MENU_ITEMS.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-150',
                active
                  ? 'bg-[#F7941D] text-white font-semibold'
                  : 'text-blue-100 hover:bg-[#0052A5] hover:text-white',
                collapsed && 'justify-center px-2'
              )}
              title={collapsed ? label : undefined}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && <span className="truncate">{label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="border-t border-[#0052A5] p-2">
        <button
          onClick={handleLogout}
          className={cn(
            'flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-300 hover:bg-red-900/20 hover:text-red-200 rounded transition-colors duration-150',
            collapsed && 'justify-center px-2'
          )}
          title={collapsed ? 'Logout' : undefined}
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="fixed top-20 left-2 z-50 lg:hidden bg-[#003580] text-white p-2 rounded shadow-lg"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <Menu className="w-4 h-4" />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-64 bg-[#003580] z-50">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside
        className={cn(
          'hidden lg:flex flex-col bg-[#003580] text-white transition-[width] duration-200 ease-in-out flex-shrink-0',
          collapsed ? 'w-14' : 'w-60'
        )}
      >
        <button
          className="absolute -right-3 top-24 bg-[#003580] border border-[#0052A5] rounded-full p-0.5 z-10"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed
            ? <ChevronRight className="w-3 h-3 text-white" />
            : <ChevronLeft className="w-3 h-3 text-white" />}
        </button>
        <SidebarContent />
      </aside>
    </>
  )
}
