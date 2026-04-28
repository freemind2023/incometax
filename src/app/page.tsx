import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HeroBanner from '@/components/home/HeroBanner'
import QuickLinks from '@/components/home/QuickLinks'
import WhatsNew from '@/components/home/WhatsNew'
import StatCards from '@/components/home/StatCards'
import Link from 'next/link'
import { ExternalLink } from 'lucide-react'

const IMPORTANT_LINKS = [
  'Tax Calendar', 'Tax Slabs 2024-25', 'Downloads',
  'Help Centre', 'Acts & Rules', 'Income Tax Forms',
  'TDS Rates', 'Deductions Chapter VIA', 'Advance Tax', 'e-Verify ITR',
]

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroBanner />
        <QuickLinks />

        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="grid md:grid-cols-2 gap-8">
            <WhatsNew />
            <section>
              <h2 className="text-xl font-bold text-[#003580] mb-4">Important Links</h2>
              <div className="grid grid-cols-2 gap-2">
                {IMPORTANT_LINKS.map((link) => (
                  <Link
                    key={link}
                    href="/help"
                    className="flex items-center gap-2 p-3 rounded-lg border border-gray-200 hover:border-[#003580]/30 hover:bg-blue-50/50 text-sm text-gray-700 hover:text-[#003580] transition-all duration-150"
                  >
                    <ExternalLink className="w-3 h-3 flex-shrink-0 text-[#F7941D]" />
                    {link}
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>

        <StatCards />

        <section className="bg-[#003580] text-white py-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold mb-2">Start Your Tax Education Journey</h2>
            <p className="text-blue-200 mb-6">Register for free and explore the complete ITR filing simulation.</p>
            <div className="flex gap-4 justify-center">
              <Link href="/register" className="bg-[#F7941D] hover:bg-[#E07B10] text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-150">
                Register Now
              </Link>
              <Link href="/help" className="border border-white text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-lg transition-colors duration-150">
                Learn More
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
