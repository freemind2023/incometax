import { createServerSupabaseClient } from '@/lib/supabase/server'
import { AlertTriangle, TrendingUp, CreditCard, Wallet, FileCheck } from 'lucide-react'
import TaxSummaryChart from '@/components/dashboard/TaxSummaryChart'
import RecentActivity from '@/components/dashboard/RecentActivity'
import FilingStatusCard from '@/components/dashboard/FilingStatusCard'
import type { ITRFiling } from '@/types'

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  const [{ data: profile }, { data: filings }, { data: notices }] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user!.id).single(),
    supabase.from('itr_filings').select('*').eq('user_id', user!.id).order('created_at', { ascending: false }).limit(5),
    supabase.from('notices').select('*').eq('user_id', user!.id).eq('status', 'pending'),
  ])

  const totalTaxPaid = (filings ?? []).reduce((s: number, f: ITRFiling) => s + (f.tax_payable ?? 0), 0)
  const totalRefund  = (filings ?? []).reduce((s: number, f: ITRFiling) => s + (f.refund_amount ?? 0), 0)

  const SUMMARY_CARDS = [
    { label: 'Returns Filed',    value: (filings ?? []).length,    icon: FileCheck,   color: 'bg-blue-50 text-blue-700' },
    { label: 'Tax Paid (Total)', value: `₹${totalTaxPaid.toLocaleString('en-IN')}`, icon: TrendingUp, color: 'bg-orange-50 text-orange-700' },
    { label: 'TDS Credit',       value: '₹61,500',                 icon: CreditCard,  color: 'bg-green-50 text-green-700' },
    { label: 'Refund Due',       value: `₹${totalRefund.toLocaleString('en-IN')}`,  icon: Wallet,    color: 'bg-purple-50 text-purple-700' },
  ]

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Welcome */}
      <div className="bg-[#003580] text-white rounded-xl px-6 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>
            <h1 className="text-lg font-bold">Welcome, {profile?.full_name ?? 'User'}</h1>
            <p className="text-blue-200 text-sm">PAN: {profile?.pan ?? 'Not set'} | Last Login: {new Date().toLocaleDateString('en-IN', { dateStyle: 'medium' })}</p>
          </div>
          <div className="text-xs text-blue-300">AY 2024-25 | {new Date().toLocaleDateString('en-IN', { dateStyle: 'long' })}</div>
        </div>
      </div>

      {/* Pending Actions */}
      <div>
        <h2 className="font-semibold text-gray-800 mb-3">Pending Actions</h2>
        <div className="grid md:grid-cols-3 gap-3">
          <div className="border-l-4 border-orange-400 bg-orange-50 rounded-r-lg p-4">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-gray-800">File ITR for AY 2024-25</div>
                <div className="text-xs text-gray-500 mt-0.5">Due: 31 July 2025</div>
              </div>
            </div>
          </div>
          <div className="border-l-4 border-blue-400 bg-blue-50 rounded-r-lg p-4">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-gray-800">Verify AIS Data</div>
                <div className="text-xs text-gray-500 mt-0.5">Before filing your return</div>
              </div>
            </div>
          </div>
          {(notices ?? []).length > 0 && (
            <div className="border-l-4 border-red-400 bg-red-50 rounded-r-lg p-4">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-gray-800">{(notices ?? []).length} Notice(s) Pending</div>
                  <div className="text-xs text-gray-500 mt-0.5">Please respond promptly</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {SUMMARY_CARDS.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-200 p-4">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${color}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="text-lg font-bold text-gray-800">{value}</div>
            <div className="text-xs text-gray-500">{label}</div>
          </div>
        ))}
      </div>

      {/* Chart + Activity */}
      <div className="grid md:grid-cols-2 gap-6">
        <TaxSummaryChart />
        <RecentActivity />
      </div>

      {/* Recent Filings */}
      {(filings ?? []).length > 0 && (
        <div>
          <h2 className="font-semibold text-gray-800 mb-3">Recent Filings</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(filings ?? []).map((f: ITRFiling) => <FilingStatusCard key={f.id} filing={f} />)}
          </div>
        </div>
      )}
    </div>
  )
}
