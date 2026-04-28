import Link from 'next/link'
import {
  CreditCard, Zap, MapPin, ClipboardCheck,
  ShieldCheck, Link2, RotateCcw, BarChart2
} from 'lucide-react'

const LINKS = [
  { icon: CreditCard,     label: 'e-Pay Tax',              href: '/register', color: 'text-blue-600 bg-blue-50' },
  { icon: Zap,            label: 'Instant e-PAN',          href: '/register', color: 'text-orange-600 bg-orange-50' },
  { icon: MapPin,         label: 'Know Your AO',           href: '/register', color: 'text-green-600 bg-green-50' },
  { icon: ClipboardCheck, label: 'Verify Service Request', href: '/register', color: 'text-purple-600 bg-purple-50' },
  { icon: ShieldCheck,    label: 'e-Verify Return',        href: '/register', color: 'text-teal-600 bg-teal-50' },
  { icon: Link2,          label: 'Link Aadhaar',           href: '/register', color: 'text-red-600 bg-red-50' },
  { icon: RotateCcw,      label: 'Check Refund',           href: '/register', color: 'text-indigo-600 bg-indigo-50' },
  { icon: BarChart2,      label: 'AIS / 26AS',             href: '/register', color: 'text-pink-600 bg-pink-50' },
]

export default function QuickLinks() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl font-bold text-[#003580] mb-6 text-center">Quick Links</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {LINKS.map(({ icon: Icon, label, href, color }) => (
            <Link
              key={label}
              href={href}
              className="flex flex-col items-center gap-3 p-4 rounded-xl border border-gray-100 hover:border-[#003580]/30 hover:shadow-md transition-all duration-200 group"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color} group-hover:scale-110 transition-transform duration-200`}>
                <Icon className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold text-gray-700 text-center leading-tight">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
