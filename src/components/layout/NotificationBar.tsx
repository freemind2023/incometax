'use client'

import { useState } from 'react'
import { X, Phone } from 'lucide-react'

export default function NotificationBar() {
  const [visible, setVisible] = useState(true)
  if (!visible) return null

  return (
    <div className="bg-[#002060] text-white text-xs py-1.5 px-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1">
          <Phone className="w-3 h-3" />
          Helpline: 1800-103-0025 (Toll Free) | 080-46122000
        </span>
        <span className="hidden md:block">|</span>
        <span className="hidden md:block">AY 2024-25 ITR filing is open. Due date: 31 July 2025</span>
      </div>
      <button onClick={() => setVisible(false)} className="hover:opacity-70 transition-opacity duration-150">
        <X className="w-3 h-3" />
      </button>
    </div>
  )
}
