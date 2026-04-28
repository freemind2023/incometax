import { createServerSupabaseClient } from '@/lib/supabase/server'
import { CheckCircle, Circle, Clock } from 'lucide-react'
import type { ITRFiling } from '@/types'

const STEPS_TIMELINE = [
  { key: 'filed',      label: 'ITR Filed' },
  { key: 'verified',   label: 'e-Verified' },
  { key: 'processing', label: 'Processing' },
  { key: 'refund',     label: 'Refund Issued' },
]

export default async function RefundStatusPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: filings } = await supabase
    .from('itr_filings')
    .select('*')
    .eq('user_id', user!.id)
    .gt('refund_amount', 0)
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-3xl">
      <h1 className="text-xl font-bold text-gray-800 mb-6">Refund Status</h1>

      {(!filings || filings.length === 0) ? (
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
          <p className="text-gray-500 text-sm">No refund records found. File a return with refund due to see status.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {(filings as ITRFiling[]).map((filing) => (
            <div key={filing.id} className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="font-semibold text-gray-800">{filing.itr_form} — AY {filing.assessment_year}</div>
                  <div className="text-sm text-gray-500">Ack: {filing.acknowledgement_no}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-500">Refund Amount</div>
                  <div className="text-lg font-bold text-green-600">₹{filing.refund_amount.toLocaleString('en-IN')}</div>
                </div>
              </div>

              {/* Timeline */}
              <div className="flex items-center gap-0">
                {STEPS_TIMELINE.map((step, i) => {
                  const completed = i < 2
                  const current = i === 2
                  return (
                    <div key={step.key} className="flex items-center flex-1 last:flex-none">
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${completed ? 'bg-green-500' : current ? 'bg-[#003580]' : 'bg-gray-200'}`}>
                          {completed ? <CheckCircle className="w-4 h-4 text-white" /> : current ? <Clock className="w-4 h-4 text-white" /> : <Circle className="w-4 h-4 text-gray-400" />}
                        </div>
                        <div className={`text-xs mt-1 text-center w-20 ${completed ? 'text-green-600 font-semibold' : current ? 'text-[#003580] font-semibold' : 'text-gray-400'}`}>
                          {step.label}
                        </div>
                      </div>
                      {i < STEPS_TIMELINE.length - 1 && (
                        <div className={`flex-1 h-0.5 mb-5 ${i < 1 ? 'bg-green-500' : 'bg-gray-200'}`} />
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="mt-4 bg-blue-50 rounded-lg p-3 text-sm text-blue-800">
                Refund will be credited to your bank account via NECS. Mode: Direct Credit
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
