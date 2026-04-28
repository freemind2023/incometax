'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const MOCK_DATA = [
  { year: 'AY 2022-23', grossIncome: 700000, taxPaid: 52500 },
  { year: 'AY 2023-24', grossIncome: 760000, taxPaid: 62000 },
  { year: 'AY 2024-25', grossIncome: 823000, taxPaid: 74600 },
]

const formatINR = (value: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)

export default function TaxSummaryChart() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <h3 className="font-semibold text-gray-800 mb-4 text-sm">Income vs Tax — Last 3 Assessment Years</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={MOCK_DATA} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="year" tick={{ fontSize: 11 }} />
          <YAxis tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} tick={{ fontSize: 11 }} />
          <Tooltip formatter={(value) => formatINR(Number(value))} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="grossIncome" name="Gross Income" fill="#003580" radius={[4, 4, 0, 0]} />
          <Bar dataKey="taxPaid" name="Tax Paid" fill="#F7941D" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
