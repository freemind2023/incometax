import { createServerSupabaseClient } from '@/lib/supabase/server'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import type { AISData } from '@/types'

export default async function AISPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: aisData } = await supabase.from('ais_data').select('*').eq('user_id', user!.id)

  const grouped: Record<string, AISData[]> = {}
  for (const item of (aisData ?? []) as AISData[]) {
    if (!grouped[item.transaction_type]) grouped[item.transaction_type] = []
    grouped[item.transaction_type].push(item)
  }

  const totalIncome = (aisData ?? []).reduce((s: number, d: AISData) => s + d.amount, 0)
  const totalTDS = (aisData ?? []).reduce((s: number, d: AISData) => s + d.tds_amount, 0)

  return (
    <div className="max-w-5xl">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-800">Annual Information Summary (AIS)</h1>
        <p className="text-sm text-gray-500">Financial Year 2024-25 — Simulated data</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Income Reported', value: `₹${totalIncome.toLocaleString('en-IN')}`, color: 'bg-blue-50 text-blue-800' },
          { label: 'Total TDS Deducted',   value: `₹${totalTDS.toLocaleString('en-IN')}`,   color: 'bg-green-50 text-green-800' },
          { label: 'Transactions',          value: (aisData ?? []).length,                  color: 'bg-orange-50 text-orange-800' },
        ].map(({ label, value, color }) => (
          <div key={label} className={`${color} rounded-xl p-4`}>
            <div className="text-lg font-bold">{value}</div>
            <div className="text-xs mt-1">{label}</div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="ais">
        <TabsList className="mb-4">
          <TabsTrigger value="ais">AIS</TabsTrigger>
          <TabsTrigger value="tis">TIS</TabsTrigger>
        </TabsList>

        <TabsContent value="ais">
          <Accordion className="space-y-2">
            {Object.entries(grouped).map(([type, items]) => (
              <AccordionItem key={type} value={type} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold capitalize text-sm">{type.replace('_', ' ')} Income</span>
                    <span className="text-xs bg-[#003580] text-white px-2 py-0.5 rounded-full">{items.length} entries</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-xs text-gray-500 border-b border-gray-100">
                        <th className="text-left py-2">Deductor / Entity</th>
                        <th className="text-right py-2">Amount</th>
                        <th className="text-right py-2">TDS</th>
                        <th className="text-right py-2">Feedback</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item) => (
                        <tr key={item.id} className="border-b border-gray-50 last:border-0">
                          <td className="py-2">{item.deductor_name ?? '—'}</td>
                          <td className="py-2 text-right">₹{item.amount.toLocaleString('en-IN')}</td>
                          <td className="py-2 text-right text-green-600">₹{item.tds_amount.toLocaleString('en-IN')}</td>
                          <td className="py-2 text-right">
                            <button className="text-xs text-[#0052A5] hover:text-[#F7941D] transition-colors duration-150">
                              Add Feedback
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          {(aisData ?? []).length === 0 && (
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-500 text-sm">
              No AIS data found. Demo data is seeded on registration.
            </div>
          )}
        </TabsContent>

        <TabsContent value="tis">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['Income Category', 'Reported Value', 'Processed Value', 'Adopted Value'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(aisData ?? []).map((item: AISData) => (
                  <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="px-4 py-3 capitalize font-medium">{item.transaction_type.replace('_', ' ')}</td>
                    <td className="px-4 py-3">₹{item.amount.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3">₹{item.amount.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3 text-[#003580] font-semibold">₹{item.amount.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
