import Link from 'next/link'
import { FileText, ChevronRight } from 'lucide-react'

const FORMS = [
  {
    id: 'itr1',
    name: 'ITR-1 Sahaj',
    href: '/file-return/itr1',
    who: 'Salaried individuals with income up to ₹50L from salary, one house property, and other sources',
    eligible: true,
  },
  {
    id: 'itr2',
    name: 'ITR-2',
    href: '/file-return/itr2',
    who: 'Individuals/HUF not having income from business or profession',
    eligible: true,
  },
  {
    id: 'itr3',
    name: 'ITR-3',
    href: '#',
    who: 'Individuals/HUF with income from business or profession',
    eligible: false,
  },
  {
    id: 'itr4',
    name: 'ITR-4 Sugam',
    href: '/file-return/itr4',
    who: 'Individuals, HUF, Firms under presumptive taxation scheme',
    eligible: true,
  },
]

export default function ITRFormSelector() {
  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
        Select the appropriate ITR form based on your income sources and taxpayer type for AY 2024-25.
      </div>
      <div className="grid gap-4">
        {FORMS.map((form) => (
          <div
            key={form.id}
            className={`border rounded-xl p-4 transition-all duration-200 ${
              form.eligible
                ? 'border-gray-200 hover:border-[#003580] hover:shadow-md cursor-pointer'
                : 'border-gray-100 opacity-60 cursor-not-allowed'
            }`}
          >
            {form.eligible ? (
              <Link href={form.href} className="flex items-start gap-4">
                <div className="bg-[#003580] text-white rounded-lg p-2 flex-shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-gray-800">{form.name}</div>
                  <div className="text-sm text-gray-500 mt-0.5">{form.who}</div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
              </Link>
            ) : (
              <div className="flex items-start gap-4">
                <div className="bg-gray-200 text-gray-400 rounded-lg p-2 flex-shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-gray-500">{form.name}</div>
                  <div className="text-sm text-gray-400 mt-0.5">{form.who}</div>
                  <div className="text-xs text-orange-600 mt-1">Coming soon in simulation</div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
