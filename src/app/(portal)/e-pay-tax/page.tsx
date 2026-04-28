'use client'

import { useState } from 'react'
import { useProfile } from '@/hooks/useProfile'
import { createClient } from '@/lib/supabase/client'
import { generateChallanNo, generateBSRCode } from '@/lib/tax/calculator'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { CheckCircle, Loader2 } from 'lucide-react'

const STEPS = ['Verify PAN', 'Challan Details', 'Payment Mode', 'Confirmation']
const BANKS = ['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Punjab National Bank', 'Bank of Baroda']

export default function EPayTaxPage() {
  const { profile } = useProfile()
  const [step, setStep] = useState(0)
  const [panInput, setPanInput] = useState('')
  const [challan, setChallan] = useState({ type: '280', paymentType: 'Self Assessment Tax', ay: '2024-25', basicTax: 0, surcharge: 0, cess: 0, interest: 0, penalty: 0 })
  const [bank, setBank] = useState('')
  const [payMode, setPayMode] = useState('Net Banking')
  const [loading, setLoading] = useState(false)
  const [challanNo, setChallanNo] = useState('')
  const [bsr, setBsr] = useState('')
  const supabase = createClient()

  const total = challan.basicTax + challan.surcharge + challan.cess + challan.interest + challan.penalty

  const handlePayment = async () => {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setLoading(false); return }

    const challanNum = generateChallanNo()
    const bsrCode = generateBSRCode()
    await supabase.from('tax_payments').insert({
      user_id: user.id,
      challan_no: challanNum,
      payment_type: challan.paymentType,
      assessment_year: challan.ay,
      amount: total,
      bank_name: bank,
      payment_date: new Date().toISOString().slice(0, 10),
      bsr_code: bsrCode,
      status: 'paid',
    })
    setChallanNo(challanNum)
    setBsr(bsrCode)
    setStep(3)
    setLoading(false)
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-800">e-Pay Tax</h1>
        <p className="text-sm text-gray-500">Pay Advance Tax / Self Assessment Tax (Simulation)</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <Progress value={((step + 1) / STEPS.length) * 100} className="h-1.5 mb-2" />
        <div className="flex justify-between text-xs">
          {STEPS.map((s, i) => <span key={s} className={i <= step ? 'text-[#003580] font-semibold' : 'text-gray-400'}>{s}</span>)}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        {step === 0 && (
          <div className="space-y-3">
            <h2 className="font-semibold text-gray-800">Verify PAN</h2>
            <div>
              <Label>Enter PAN</Label>
              <Input value={panInput} onChange={e => setPanInput(e.target.value.toUpperCase())} placeholder="e.g., ABCDE1234F" maxLength={10} className="uppercase" />
            </div>
            {profile?.pan && (
              <div className="bg-blue-50 rounded-lg p-3 text-sm text-blue-800">
                Your PAN: <strong>{profile.pan}</strong> — Name: {profile.full_name}
              </div>
            )}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-gray-800">Challan Details</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Challan Type</Label>
                <select value={challan.type} onChange={e => setChallan(c => ({ ...c, type: e.target.value }))} className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm">
                  <option value="280">Challan 280 — Income Tax</option>
                  <option value="281">Challan 281 — TDS/TCS</option>
                  <option value="282">Challan 282 — STT</option>
                </select>
              </div>
              <div>
                <Label>Assessment Year</Label>
                <select value={challan.ay} onChange={e => setChallan(c => ({ ...c, ay: e.target.value }))} className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm">
                  <option>2024-25</option><option>2023-24</option><option>2025-26</option>
                </select>
              </div>
              <div>
                <Label>Type of Payment</Label>
                <select value={challan.paymentType} onChange={e => setChallan(c => ({ ...c, paymentType: e.target.value }))} className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm">
                  <option>Advance Tax</option>
                  <option>Self Assessment Tax</option>
                  <option>Tax on Distributed Profits</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                { key: 'basicTax', label: 'Basic Tax' },
                { key: 'surcharge', label: 'Surcharge' },
                { key: 'cess', label: 'Education Cess' },
                { key: 'interest', label: 'Interest' },
                { key: 'penalty', label: 'Penalty' },
              ].map(({ key, label }) => (
                <div key={key}>
                  <Label className="text-xs">{label}</Label>
                  <Input type="number" value={(challan as unknown as Record<string, number>)[key] || ''} onChange={e => setChallan(c => ({ ...c, [key]: Number(e.target.value) }))} placeholder="0" />
                </div>
              ))}
            </div>
            <div className="bg-[#003580]/5 rounded-lg p-3 font-semibold text-sm">
              Total Amount: ₹{total.toLocaleString('en-IN')}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-gray-800">Payment Mode</h2>
            <div className="grid grid-cols-2 gap-3">
              {['Net Banking', 'Debit Card', 'RTGS/NEFT', 'Pay at Bank Counter'].map((m) => (
                <button key={m} onClick={() => setPayMode(m)} className={`border-2 rounded-lg p-3 text-sm font-medium transition-all duration-150 ${payMode === m ? 'border-[#003580] bg-[#003580]/5 text-[#003580]' : 'border-gray-200 text-gray-600'}`}>
                  {m}
                </button>
              ))}
            </div>
            {(payMode === 'Net Banking' || payMode === 'Debit Card') && (
              <div>
                <Label>Select Bank</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {BANKS.map((b) => (
                    <button key={b} onClick={() => setBank(b)} className={`border rounded-lg p-2 text-xs text-left transition-all duration-150 ${bank === b ? 'border-[#003580] bg-[#003580]/5' : 'border-gray-200 hover:border-gray-300'}`}>
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800">
              ⚠️ This is a simulation. No real payment will be processed.
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center space-y-4">
            <CheckCircle className="w-14 h-14 text-green-500 mx-auto" />
            <h2 className="text-xl font-bold text-gray-800">Payment Successful!</h2>
            <div className="bg-gray-50 rounded-lg p-4 text-left text-sm space-y-2">
              {[
                ['Challan No.', challanNo],
                ['BSR Code', bsr],
                ['Date', new Date().toLocaleDateString('en-IN', { dateStyle: 'long' })],
                ['Amount', `₹${total.toLocaleString('en-IN')}`],
                ['Payment Type', challan.paymentType],
                ['Assessment Year', challan.ay],
                ['Bank', bank || payMode],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-gray-100 pb-1.5">
                  <span className="text-gray-500">{k}</span>
                  <span className="font-semibold font-mono">{v}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500">Keep this challan details for your records. It will reflect in Form 26AS within 3-5 days.</p>
          </div>
        )}

        {step < 3 && (
          <div className="flex gap-3 pt-2">
            {step > 0 && <Button variant="outline" onClick={() => setStep(s => s - 1)}>Back</Button>}
            {step < 2 ? (
              <Button onClick={() => setStep(s => s + 1)} className="ml-auto bg-[#003580] hover:bg-[#0052A5] text-white">Continue</Button>
            ) : (
              <Button onClick={handlePayment} disabled={loading || total === 0} className="ml-auto bg-[#2E7D32] hover:bg-[#1B5E20] text-white">
                {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                {loading ? 'Processing…' : `Simulate Payment ₹${total.toLocaleString('en-IN')}`}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
