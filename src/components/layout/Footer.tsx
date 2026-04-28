import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#002060] text-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white rounded-full w-8 h-8 flex items-center justify-center overflow-hidden p-0.5 flex-shrink-0">
                <img src="/logo.png" alt="Practical Eduskills" className="w-full h-full object-contain" />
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

        {/* Practical Eduskills Contact */}
        <div className="border-t border-[#0052A5] pt-6 mb-4">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="bg-white rounded-full w-12 h-12 flex items-center justify-center overflow-hidden p-1">
                <img src="/logo.png" alt="Practical Eduskills" className="w-full h-full object-contain" />
              </div>
              <div>
                <div className="font-bold text-sm text-[#F7941D]">Practical Eduskills</div>
                <div className="text-xs text-blue-300">Experiential Education</div>
                <a href="https://www.practicaleduskills.com" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-200 hover:text-white underline transition-colors duration-150">
                  www.practicaleduskills.com
                </a>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 text-xs text-blue-300">
              <div className="flex items-start gap-1.5">
                <span className="text-[#F7941D] mt-0.5">📍</span>
                <span>3rd Floor, Butte Patil Complex, Warje Malwadi Rd,<br />Erandwane, Pune, Maharashtra 411052</span>
              </div>
              <div className="flex flex-col gap-1">
                <a href="tel:+919890959990" className="flex items-center gap-1.5 hover:text-white transition-colors duration-150">
                  <span className="text-[#F7941D]">📞</span> +91-98909-59990
                </a>
                <a href="mailto:info@practicaleduskills.com" className="flex items-center gap-1.5 hover:text-white transition-colors duration-150">
                  <span className="text-[#F7941D]">✉️</span> info@practicaleduskills.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#0052A5] pt-4 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-blue-300">
            © 2024 Practical Eduskills. Educational simulation — Not affiliated with Govt. of India.
          </p>
          <p className="text-xs font-bold text-red-400 uppercase tracking-wide">
            ⚠️ Educational Simulation — Not Official
          </p>
        </div>
      </div>
    </footer>
  )
}
