import { createServerSupabaseClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { ITRFiling } from '@/types'

const STATUS_COLORS: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-600',
  submitted: 'bg-blue-100 text-blue-700',
  processed: 'bg-green-100 text-green-700',
  verified: 'bg-purple-100 text-purple-700',
}

export default async function ViewReturnsPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: filings } = await supabase
    .from('itr_filings')
    .select('*')
    .eq('user_id', user!.id)
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Filed Returns</h1>
          <p className="text-sm text-gray-500">All your ITR submissions in this simulation</p>
        </div>
        <Link href="/file-return" className={cn(buttonVariants(), 'bg-[#003580] hover:bg-[#0052A5] text-white')}>
          File New Return
        </Link>
      </div>

      {(!filings || filings.length === 0) ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <p className="text-gray-500 mb-4">No returns filed yet.</p>
          <Link href="/file-return" className={cn(buttonVariants(), 'bg-[#003580] hover:bg-[#0052A5] text-white')}>
            File Your First Return
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {['ITR Form', 'AY', 'Gross Income', 'Tax Payable', 'Refund', 'Status', 'Filed On', 'Ack. No.'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(filings as ITRFiling[]).map((f) => (
                <tr key={f.id} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors duration-100">
                  <td className="px-4 py-3 font-semibold text-[#003580]">{f.itr_form}</td>
                  <td className="px-4 py-3">{f.assessment_year}</td>
                  <td className="px-4 py-3">₹{f.gross_income.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3 text-red-600">₹{f.tax_payable.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3 text-green-600">₹{f.refund_amount.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${STATUS_COLORS[f.filing_status]}`}>
                      {f.filing_status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{f.filed_at ? new Date(f.filed_at).toLocaleDateString('en-IN') : '—'}</td>
                  <td className="px-4 py-3 font-mono text-xs text-gray-600">{f.acknowledgement_no ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
