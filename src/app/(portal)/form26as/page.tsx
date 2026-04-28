import { createServerSupabaseClient } from '@/lib/supabase/server'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { AISData } from '@/types'

export default async function Form26ASPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: aisData } = await supabase.from('ais_data').select('*').eq('user_id', user!.id).eq('financial_year', '2024-25')

  return (
    <div className="max-w-5xl">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-800">Form 26AS — Tax Credit Statement</h1>
        <p className="text-sm text-gray-500">Financial Year 2024-25 | Annual Statement of Tax Deducted/Collected</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 text-sm text-amber-800">
        ⚠️ Form 26AS is being migrated to AIS. Please view AIS for comprehensive information.
        This shows a simplified summary for educational purposes.
      </div>

      <Tabs defaultValue="partA">
        <TabsList className="mb-4">
          <TabsTrigger value="partA">Part A — TDS on Salary</TabsTrigger>
          <TabsTrigger value="partB">Part B — TDS on Other</TabsTrigger>
          <TabsTrigger value="partC">Part C — Tax Paid</TabsTrigger>
        </TabsList>

        <TabsContent value="partA">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['#', 'Deductor Name', 'TAN', 'Total Salary', 'TDS Deducted', 'TDS Deposited'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(aisData ?? []).filter((d: AISData) => d.transaction_type === 'salary').map((d: AISData, i: number) => (
                  <tr key={d.id} className="border-b border-gray-100">
                    <td className="px-4 py-3">{i + 1}</td>
                    <td className="px-4 py-3 font-medium">{d.deductor_name}</td>
                    <td className="px-4 py-3 font-mono text-xs">AABB12345C</td>
                    <td className="px-4 py-3">₹{d.amount.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3 text-green-600">₹{d.tds_amount.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3 text-green-600">₹{d.tds_amount.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        <TabsContent value="partB">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['#', 'Deductor Name', 'Nature', 'Amount', 'TDS'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(aisData ?? []).filter((d: AISData) => d.transaction_type !== 'salary').map((d: AISData, i: number) => (
                  <tr key={d.id} className="border-b border-gray-100">
                    <td className="px-4 py-3">{i + 1}</td>
                    <td className="px-4 py-3 font-medium">{d.deductor_name}</td>
                    <td className="px-4 py-3 capitalize">{d.transaction_type.replace('_', ' ')}</td>
                    <td className="px-4 py-3">₹{d.amount.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3 text-green-600">₹{d.tds_amount.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        <TabsContent value="partC">
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-500 text-sm">
            No direct tax payments recorded. Make payments via e-Pay Tax.
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
