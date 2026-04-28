'use client'

import { useState } from 'react'
import { useProfile } from '@/hooks/useProfile'
import { createClient } from '@/lib/supabase/client'
import { calculateTax, generateAcknowledgementNo } from '@/lib/tax/calculator'
import { MAX_80C, MAX_80CCD1B, MAX_80D_SELF, MAX_80D_PARENTS, MAX_80TTA, STANDARD_DEDUCTION_NEW } from '@/lib/tax/slabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { CheckCircle, Loader2 } from 'lucide-react'

const STEPS = ['Personal Info', 'Gross Income', 'Deductions', 'Tax Computation', 'Review & Submit']

type Regime = 'new' | 'old'

export default function ITR1Page() {
  const { profile } = useProfile()
  const [step, setStep] = useState(0)
  const [regime, setRegime] = useState<Regime>('new')
  const [submitted, setSubmitted] = useState(false)
  const [ackNo, setAckNo] = useState('')
  const [loading, setLoading] = useState(false)
  const [declared, setDeclared] = useState(false)
  const supabase = createClient()

  // Personal Info
  const [personal, setPersonal] = useState({ gender: 'Male', fatherName: '', aadhaar: '', city: '', state: '', pincode: '', residentialStatus: 'Resident', filingType: 'Original' })

  // Income
  const [income, setIncome] = useState({ grossSalary: 0, exemptAllowances: 0, hpIncome: 0, interestIncome: 0, otherIncome: 0 })

  // Deductions
  const [deductions, setDeductions] = useState({ c80: 0, ccd1b: 0, d80Self: 0, d80Parents: 0, e80: 0, tta80: 0 })

  const totalDeductions = Math.min(deductions.c80, MAX_80C) + Math.min(deductions.ccd1b, MAX_80CCD1B) +
    Math.min(deductions.d80Self + deductions.d80Parents, MAX_80D_SELF + MAX_80D_PARENTS) +
    deductions.e80 + Math.min(deductions.tta80, MAX_80TTA)

  const grossIncome = income.grossSalary - income.exemptAllowances + income.hpIncome + income.interestIncome + income.otherIncome
  const stdDeduction = regime === 'new' ? STANDARD_DEDUCTION_NEW : 50000
  const taxableIncome = Math.max(0, grossIncome - stdDeduction - (regime === 'old' ? totalDeductions : 0))
  const taxResult = calculateTax(taxableIncome, regime)
  const tdsCredit = 61500
  const refund = Math.max(0, tdsCredit - taxResult.totalTax)
  const taxPayable = Math.max(0, taxResult.totalTax - tdsCredit)

  const handleSubmit = async () => {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setLoading(false); return }

    const ack = generateAcknowledgementNo()
    await supabase.from('itr_filings').insert({
      user_id: user.id,
      assessment_year: '2024-25',
      itr_form: 'ITR-1',
      filing_status: 'submitted',
      gross_income: grossIncome,
      total_deductions: totalDeductions,
      taxable_income: taxableIncome,
      tax_payable: taxPayable,
      tds_credit: tdsCredit,
      refund_amount: refund,
      acknowledgement_no: ack,
      filed_at: new Date().toISOString(),
    })

    setAckNo(ack)
    setSubmitted(true)
    setLoading(false)
  }

  if (submitted) {
    return (
      <div className="max-w-2xl">
        <div className="bg-white rounded-xl border border-green-200 p-8 text-center space-y-4">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
          <h2 className="text-xl font-bold text-gray-800">ITR Filed Successfully!</h2>
          <p className="text-sm text-gray-600">Your ITR-1 for AY 2024-25 has been submitted.</p>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-xs text-gray-500 mb-1">Acknowledgement Number</div>
            <div className="font-mono text-lg font-bold text-[#003580]">{ackNo}</div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div><div className="text-gray-500 text-xs">Gross Income</div><div className="font-semibold">₹{grossIncome.toLocaleString('en-IN')}</div></div>
            <div><div className="text-gray-500 text-xs">Tax Payable</div><div className="font-semibold text-red-600">₹{taxPayable.toLocaleString('en-IN')}</div></div>
            <div><div className="text-gray-500 text-xs">Refund</div><div className="font-semibold text-green-600">₹{refund.toLocaleString('en-IN')}</div></div>
          </div>
          <p className="text-xs text-gray-500">Please e-verify your return within 30 days to complete filing (simulation).</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-800">ITR-1 Sahaj — AY 2024-25</h1>
        <p className="text-sm text-gray-500 mt-1">For salaried individuals with total income up to ₹50 lakh</p>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <Progress value={((step + 1) / STEPS.length) * 100} className="h-1.5 mb-3" />
        <div className="flex justify-between">
          {STEPS.map((s, i) => (
            <span key={s} className={`text-xs ${i === step ? 'text-[#003580] font-semibold' : i < step ? 'text-green-600' : 'text-gray-400'}`}>
              {i < step ? '✓ ' : ''}{s}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        {/* Step 0: Personal Info */}
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-gray-800 mb-4">Personal Information</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div><Label>PAN (Locked)</Label><Input value={profile?.pan ?? ''} disabled className="bg-gray-50" /></div>
              <div><Label>Full Name</Label><Input value={profile?.full_name ?? ''} disabled className="bg-gray-50" /></div>
              <div>
                <Label>Gender</Label>
                <select value={personal.gender} onChange={e => setPersonal(p => ({ ...p, gender: e.target.value }))} className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm">
                  <option>Male</option><option>Female</option><option>Other</option>
                </select>
              </div>
              <div><Label>Father&apos;s Name</Label><Input value={personal.fatherName} onChange={e => setPersonal(p => ({ ...p, fatherName: e.target.value }))} placeholder="Father's full name" /></div>
              <div><Label>Aadhaar Number</Label><Input value={personal.aadhaar} onChange={e => setPersonal(p => ({ ...p, aadhaar: e.target.value.replace(/\D/, '').slice(0, 12) }))} placeholder="12-digit Aadhaar" maxLength={12} /></div>
              <div>
                <Label>Residential Status</Label>
                <select value={personal.residentialStatus} onChange={e => setPersonal(p => ({ ...p, residentialStatus: e.target.value }))} className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm">
                  <option>Resident</option><option>NRI</option><option>RNOR</option>
                </select>
              </div>
              <div><Label>City</Label><Input value={personal.city} onChange={e => setPersonal(p => ({ ...p, city: e.target.value }))} placeholder="City" /></div>
              <div><Label>State</Label><Input value={personal.state} onChange={e => setPersonal(p => ({ ...p, state: e.target.value }))} placeholder="State" /></div>
              <div><Label>Pincode</Label><Input value={personal.pincode} onChange={e => setPersonal(p => ({ ...p, pincode: e.target.value.replace(/\D/, '').slice(0, 6) }))} placeholder="6-digit pincode" maxLength={6} /></div>
              <div>
                <Label>Filing Type</Label>
                <select value={personal.filingType} onChange={e => setPersonal(p => ({ ...p, filingType: e.target.value }))} className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm">
                  <option>Original</option><option>Revised</option><option>Belated</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Income */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-gray-800 mb-4">Gross Total Income</h2>
            <div className="bg-blue-50 rounded-lg p-4 text-sm text-blue-800 mb-4">
              Enter income figures in INR (₹). All amounts should be as per Form 16 / bank statements.
            </div>
            <h3 className="text-sm font-semibold text-gray-700">Salary Income</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Gross Salary (from Form 16)</Label>
                <Input type="number" value={income.grossSalary || ''} onChange={e => setIncome(i => ({ ...i, grossSalary: Number(e.target.value) }))} placeholder="0" />
              </div>
              <div>
                <Label>Exempt Allowances u/s 10</Label>
                <Input type="number" value={income.exemptAllowances || ''} onChange={e => setIncome(i => ({ ...i, exemptAllowances: Number(e.target.value) }))} placeholder="HRA, LTA, etc." />
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-sm">
              <span className="text-gray-500">Net Salary: </span>
              <span className="font-semibold">₹{(income.grossSalary - income.exemptAllowances).toLocaleString('en-IN')}</span>
            </div>
            <h3 className="text-sm font-semibold text-gray-700 mt-2">Other Sources</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>House Property Income (net)</Label>
                <Input type="number" value={income.hpIncome || ''} onChange={e => setIncome(i => ({ ...i, hpIncome: Number(e.target.value) }))} placeholder="0 (negative for loss)" />
              </div>
              <div>
                <Label>Interest Income (savings/FD)</Label>
                <Input type="number" value={income.interestIncome || ''} onChange={e => setIncome(i => ({ ...i, interestIncome: Number(e.target.value) }))} placeholder="0" />
              </div>
              <div>
                <Label>Other Income (dividends, etc.)</Label>
                <Input type="number" value={income.otherIncome || ''} onChange={e => setIncome(i => ({ ...i, otherIncome: Number(e.target.value) }))} placeholder="0" />
              </div>
            </div>
            <div className="bg-[#003580]/5 rounded-lg p-3 text-sm font-semibold">
              Gross Total Income: ₹{grossIncome.toLocaleString('en-IN')}
            </div>
          </div>
        )}

        {/* Step 2: Deductions */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-gray-800 mb-2">Deductions under Chapter VI-A</h2>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800">
              Note: Deductions under Chapter VI-A are only available under the Old Tax Regime.
              You can select your regime in the next step.
            </div>
            <div className="space-y-3">
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-sm font-semibold">Section 80C (LIC, PPF, ELSS, PF, etc.)</Label>
                  <span className="text-xs text-gray-500">Max: ₹1,50,000</span>
                </div>
                <Input type="number" value={deductions.c80 || ''} onChange={e => setDeductions(d => ({ ...d, c80: Number(e.target.value) }))} placeholder="0" max={150000} />
                {deductions.c80 > MAX_80C && <p className="text-xs text-orange-600 mt-1">Capped at ₹1,50,000</p>}
              </div>
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-sm font-semibold">Section 80CCD(1B) — NPS</Label>
                  <span className="text-xs text-gray-500">Max: ₹50,000</span>
                </div>
                <Input type="number" value={deductions.ccd1b || ''} onChange={e => setDeductions(d => ({ ...d, ccd1b: Number(e.target.value) }))} placeholder="0" />
              </div>
              <div className="border rounded-lg p-4">
                <Label className="text-sm font-semibold mb-2 block">Section 80D — Health Insurance Premium</Label>
                <div className="grid md:grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs">Self & Family (max ₹25,000)</Label>
                    <Input type="number" value={deductions.d80Self || ''} onChange={e => setDeductions(d => ({ ...d, d80Self: Number(e.target.value) }))} placeholder="0" />
                  </div>
                  <div>
                    <Label className="text-xs">Parents (max ₹50,000 if senior)</Label>
                    <Input type="number" value={deductions.d80Parents || ''} onChange={e => setDeductions(d => ({ ...d, d80Parents: Number(e.target.value) }))} placeholder="0" />
                  </div>
                </div>
              </div>
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-sm font-semibold">Section 80E — Education Loan Interest</Label>
                  <span className="text-xs text-gray-500">No limit</span>
                </div>
                <Input type="number" value={deductions.e80 || ''} onChange={e => setDeductions(d => ({ ...d, e80: Number(e.target.value) }))} placeholder="0" />
              </div>
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-sm font-semibold">Section 80TTA — Savings Account Interest</Label>
                  <span className="text-xs text-gray-500">Max: ₹10,000</span>
                </div>
                <Input type="number" value={deductions.tta80 || ''} onChange={e => setDeductions(d => ({ ...d, tta80: Number(e.target.value) }))} placeholder="0" />
              </div>
            </div>
            <div className="bg-[#003580]/5 rounded-lg p-3 text-sm font-semibold">
              Total Deductions (capped): ₹{totalDeductions.toLocaleString('en-IN')}
            </div>
          </div>
        )}

        {/* Step 3: Tax Computation */}
        {step === 3 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-gray-800 mb-2">Tax Computation</h2>
            <div className="flex gap-3 mb-4">
              {(['new', 'old'] as Regime[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setRegime(r)}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold border-2 transition-all duration-150 ${regime === r ? 'border-[#003580] bg-[#003580] text-white' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}
                >
                  {r === 'new' ? 'New Regime' : 'Old Regime'}
                </button>
              ))}
            </div>

            <div className="border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  {[
                    { label: 'Gross Total Income', value: grossIncome, cls: '' },
                    { label: `Standard Deduction (${regime === 'new' ? '₹75,000' : '₹50,000'})`, value: -stdDeduction, cls: 'text-green-600' },
                    ...(regime === 'old' ? [{ label: 'Chapter VI-A Deductions', value: -totalDeductions, cls: 'text-green-600' }] : []),
                    { label: 'Total Taxable Income', value: taxableIncome, cls: 'font-semibold bg-gray-50' },
                    { label: 'Basic Tax', value: taxResult.basicTax, cls: '' },
                    { label: 'Surcharge', value: taxResult.surcharge, cls: '' },
                    { label: 'Health & Education Cess (4%)', value: taxResult.cess, cls: '' },
                    { label: 'Total Tax Liability', value: taxResult.totalTax, cls: 'font-semibold' },
                    { label: 'Less: TDS Credit (from AIS)', value: -tdsCredit, cls: 'text-green-600' },
                    { label: taxPayable > 0 ? 'Tax Payable' : 'Refund Due', value: taxPayable > 0 ? taxPayable : refund, cls: `font-bold ${taxPayable > 0 ? 'text-red-600 bg-red-50' : 'text-green-600 bg-green-50'}` },
                  ].map(({ label, value, cls }) => (
                    <tr key={label} className={`border-b border-gray-100 last:border-0 ${cls}`}>
                      <td className="px-4 py-2 text-gray-700">{label}</td>
                      <td className={`px-4 py-2 text-right font-mono ${cls}`}>
                        ₹{Math.abs(value).toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-blue-50 rounded-lg p-3">
              <div>
                <span className="text-gray-500">Under New Regime: </span>
                <span className="font-semibold">₹{calculateTax(Math.max(0, grossIncome - STANDARD_DEDUCTION_NEW), 'new').totalTax.toLocaleString('en-IN')}</span>
              </div>
              <div>
                <span className="text-gray-500">Under Old Regime: </span>
                <span className="font-semibold">₹{calculateTax(Math.max(0, grossIncome - 50000 - totalDeductions), 'old').totalTax.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Review & Submit */}
        {step === 4 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-gray-800 mb-2">Review & Submit</h2>
            <div className="space-y-3 text-sm">
              {[
                ['PAN', profile?.pan ?? '—'],
                ['Name', profile?.full_name ?? '—'],
                ['Assessment Year', '2024-25'],
                ['Form', 'ITR-1 Sahaj'],
                ['Tax Regime', regime === 'new' ? 'New Regime' : 'Old Regime'],
                ['Gross Income', `₹${grossIncome.toLocaleString('en-IN')}`],
                ['Deductions', `₹${totalDeductions.toLocaleString('en-IN')}`],
                ['Taxable Income', `₹${taxableIncome.toLocaleString('en-IN')}`],
                ['Total Tax', `₹${taxResult.totalTax.toLocaleString('en-IN')}`],
                ['TDS Credit', `₹${tdsCredit.toLocaleString('en-IN')}`],
                [taxPayable > 0 ? 'Tax Payable' : 'Refund Due', `₹${(taxPayable > 0 ? taxPayable : refund).toLocaleString('en-IN')}`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-gray-100 pb-1.5">
                  <span className="text-gray-500">{k}</span>
                  <span className="font-semibold text-gray-800">{v}</span>
                </div>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <label className="flex items-start gap-2 cursor-pointer">
                <input type="checkbox" checked={declared} onChange={e => setDeclared(e.target.checked)} className="mt-1" />
                <span className="text-xs text-gray-700 leading-relaxed">
                  I, <strong>{profile?.full_name ?? '[Name]'}</strong>, solemnly declare that to the best of my knowledge and belief, the information given in this return is correct and complete. I further declare that I am making this return in my capacity as Individual and I am competent to make this return. <em>(Educational Simulation Declaration)</em>
                </span>
              </label>
            </div>

            <div className="bg-blue-50 rounded-lg p-3 text-xs text-blue-800">
              e-Verification: This return will be simulated as e-Verified via Aadhaar OTP.
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
          {step > 0 && (
            <Button variant="outline" onClick={() => setStep(s => s - 1)}>Back</Button>
          )}
          {step < 4 ? (
            <Button onClick={() => setStep(s => s + 1)} className="ml-auto bg-[#003580] hover:bg-[#0052A5] text-white">
              Save & Continue
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!declared || loading}
              className="ml-auto bg-[#2E7D32] hover:bg-[#1B5E20] text-white"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              {loading ? 'Submitting…' : 'Submit Return'}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
