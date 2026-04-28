import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <div className="bg-[#003580] py-8">
          <div className="max-w-5xl mx-auto px-4">
            <h1 className="text-2xl font-bold text-white">Contact Us</h1>
            <p className="text-blue-200 text-sm mt-1">Educational Simulation — Contact for help with the training portal</p>
          </div>
        </div>
        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-gray-800">Helpline Numbers (Simulation)</h2>
              {[
                { icon: Phone, title: 'Toll Free', value: '1800-103-0025', sub: 'Mon–Fri: 8 AM–10 PM' },
                { icon: Phone, title: 'Helpdesk', value: '080-46122000', sub: 'Mon–Sat: 8 AM–8 PM' },
                { icon: Mail,  title: 'Email',    value: 'itd.edusim@example.com', sub: 'Response within 3 working days' },
              ].map(({ icon: Icon, title, value, sub }) => (
                <div key={title} className="bg-white rounded-xl border border-gray-200 p-4 flex items-start gap-3">
                  <div className="bg-[#003580]/10 rounded-lg p-2">
                    <Icon className="w-5 h-5 text-[#003580]" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 text-sm">{title}</div>
                    <div className="text-[#003580] font-mono">{value}</div>
                    <div className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" />{sub}
                    </div>
                  </div>
                </div>
              ))}
              <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-start gap-3">
                <div className="bg-[#003580]/10 rounded-lg p-2">
                  <MapPin className="w-5 h-5 text-[#003580]" />
                </div>
                <div>
                  <div className="font-semibold text-gray-800 text-sm">CPC Address (Official)</div>
                  <div className="text-sm text-gray-600 leading-relaxed mt-0.5">
                    Income Tax Department<br />
                    Centralized Processing Centre<br />
                    Bengaluru, Karnataka — 560500
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Send Message</h2>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800 mb-4">
                ⚠️ This is a simulation. Messages are not actually sent.
              </div>
              <form className="space-y-3">
                <div><label className="text-sm font-medium text-gray-700">Name</label><input type="text" className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm mt-1" placeholder="Your name" /></div>
                <div><label className="text-sm font-medium text-gray-700">Email</label><input type="email" className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm mt-1" placeholder="email@example.com" /></div>
                <div><label className="text-sm font-medium text-gray-700">Query Type</label>
                  <select className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm mt-1">
                    <option>ITR Filing</option><option>Refund</option><option>TDS</option><option>Login Issue</option><option>Other</option>
                  </select>
                </div>
                <div><label className="text-sm font-medium text-gray-700">Message</label><textarea rows={4} className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm mt-1 resize-none" placeholder="Describe your query…" /></div>
                <button type="button" className="w-full bg-[#003580] hover:bg-[#0052A5] text-white font-semibold py-2 rounded-lg text-sm transition-colors duration-150">
                  Submit (Simulation)
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
