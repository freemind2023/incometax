import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#002060] text-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white rounded-full w-8 h-8 flex items-center justify-center">
                <span className="text-[#003580] font-black text-xs">IT</span>
              </div>
              <div>
                <div className="font-bold text-sm">Income Tax Dept.</div>
                <div className="text-xs text-blue-300">Govt. of India (Simulation)</div>
              </div>
            </div>
            <p className="text-xs text-blue-300 leading-relaxed">
              Educational simulation portal for student training. Not an official government website.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3 text-[#F7941D]">Quick Links</h4>
            <ul className="space-y-1.5 text-xs text-blue-200">
              <li><Link href="/help" className="hover:text-white transition-colors duration-150">Help Centre</Link></li>
              <li><Link href="/downloads" className="hover:text-white transition-colors duration-150">Downloads</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors duration-150">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors duration-150">Tax Calendar</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors duration-150">Acts & Rules</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3 text-[#F7941D]">Services</h4>
            <ul className="space-y-1.5 text-xs text-blue-200">
              <li><Link href="/register" className="hover:text-white transition-colors duration-150">e-File ITR</Link></li>
              <li><Link href="/register" className="hover:text-white transition-colors duration-150">e-Pay Tax</Link></li>
              <li><Link href="/register" className="hover:text-white transition-colors duration-150">Check Refund</Link></li>
              <li><Link href="/register" className="hover:text-white transition-colors duration-150">Form 26AS</Link></li>
              <li><Link href="/register" className="hover:text-white transition-colors duration-150">AIS</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3 text-[#F7941D]">Important</h4>
            <ul className="space-y-1.5 text-xs text-blue-200">
              <li><Link href="#" className="hover:text-white transition-colors duration-150">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors duration-150">Disclaimer</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors duration-150">Sitemap</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors duration-150">Screen Reader</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors duration-150">Accessibility</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#0052A5] pt-4 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-blue-300">
            © 2024 Income Tax Department, Government of India
          </p>
          <p className="text-xs font-bold text-red-400 uppercase tracking-wide">
            ⚠️ Educational Simulation — Not Official
          </p>
        </div>
      </div>
    </footer>
  )
}
