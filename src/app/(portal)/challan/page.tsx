import { createServerSupabaseClient } from '@/lib/supabase/server'
import type { TaxPayment } from '@/types'

export default async function ChallanPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: payments } = await supabase.from('tax_payments').select('*').eq('user_id', user!.id).order('created_at', { ascending: false })

  return (
    <div className="max-w-5xl">
      <h1 className="text-xl font-bold text-gray-800 mb-6">Challan Status</h1>
      {(!payments || payments.length === 0) ? (
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-500 text-sm">
          No tax payments recorded. Go to e-Pay Tax to make a payment.
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {['Challan No.', 'Type', 'AY', 'Amount', 'Bank', 'Date', 'BSR Code', 'Status'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(payments as TaxPayment[]).map((p) => (
                <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="px-4 py-3 font-mono text-xs">{p.challan_no}</td>
                  <td className="px-4 py-3">{p.payment_type}</td>
                  <td className="px-4 py-3">{p.assessment_year}</td>
                  <td className="px-4 py-3 font-semibold">₹{p.amount.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3">{p.bank_name ?? '—'}</td>
                  <td className="px-4 py-3">{p.payment_date ?? '—'}</td>
                  <td className="px-4 py-3 font-mono text-xs">{p.bsr_code ?? '—'}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full capitalize">{p.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
