import { Calendar, ChevronRight } from 'lucide-react'

const NEWS_ITEMS = [
  { date: '15 Apr 2025', text: 'New ITR forms for AY 2024-25 now available for e-filing' },
  { date: '31 Mar 2025', text: 'Advance Tax 4th instalment due date: 15 March 2025' },
  { date: '20 Mar 2025', text: 'AIS mobile app launched — track your annual information on the go' },
  { date: '10 Mar 2025', text: 'Updated FAQ on New Tax Regime for AY 2024-25 available' },
  { date: '01 Mar 2025', text: 'e-Verification of ITR now mandatory within 30 days of filing' },
  { date: '15 Feb 2025', text: 'Form 16 deadline for employers: 15 June 2025' },
]

export default function WhatsNew() {
  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-[#003580]">What&apos;s New</h2>
          <button className="text-sm text-[#0052A5] hover:text-[#F7941D] flex items-center gap-1 transition-colors duration-150">
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-auto max-h-72">
            {NEWS_ITEMS.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 border-b border-gray-100 last:border-0 hover:bg-blue-50/50 transition-colors duration-150"
              >
                <div className="flex items-center gap-1 text-[10px] text-gray-500 whitespace-nowrap pt-0.5">
                  <Calendar className="w-3 h-3" />
                  {item.date}
                </div>
                <div className="text-sm text-gray-700 leading-snug">{item.text}</div>
                <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0 mt-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
