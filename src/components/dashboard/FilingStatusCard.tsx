import { Badge } from '@/components/ui/badge'
import type { ITRFiling } from '@/types'

const STATUS_COLOR: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-600',
  submitted: 'bg-blue-100 text-blue-700',
  processed: 'bg-green-100 text-green-700',
  verified: 'bg-purple-100 text-purple-700',
}

interface Props { filing: ITRFiling }

export default function FilingStatusCard({ filing }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="font-semibold text-gray-800 text-sm">{filing.itr_form}</div>
          <div className="text-xs text-gray-500">AY {filing.assessment_year}</div>
        </div>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${STATUS_COLOR[filing.filing_status] ?? 'bg-gray-100 text-gray-600'}`}>
          {filing.filing_status}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs mt-3">
        <div>
          <div className="text-gray-500">Gross Income</div>
          <div className="font-semibold text-gray-800">₹{filing.gross_income.toLocaleString('en-IN')}</div>
        </div>
        <div>
          <div className="text-gray-500">Tax Payable</div>
          <div className="font-semibold text-gray-800">₹{filing.tax_payable.toLocaleString('en-IN')}</div>
        </div>
        {filing.refund_amount > 0 && (
          <div className="col-span-2">
            <div className="text-gray-500">Refund</div>
            <div className="font-semibold text-green-600">₹{filing.refund_amount.toLocaleString('en-IN')}</div>
          </div>
        )}
      </div>
      {filing.acknowledgement_no && (
        <div className="mt-2 pt-2 border-t border-gray-100 text-xs text-gray-500">
          Ack: <span className="font-mono text-gray-700">{filing.acknowledgement_no}</span>
        </div>
      )}
    </div>
  )
}
