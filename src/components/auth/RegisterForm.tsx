'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'

const STEPS = ['Taxpayer Type', 'Basic Details', 'Password Setup']

const TAXPAYER_TYPES = ['Individual', 'HUF', 'Company', 'Firm/LLP', 'Others']

export default function RegisterForm() {
  const [step, setStep] = useState(0)
  const [type, setType] = useState('')
  const [form, setForm] = useState({ fullName: '', pan: '', dob: '', mobile: '', email: '' })
  const [passwords, setPasswords] = useState({ password: '', confirm: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const validatePAN = (pan: string) => /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)
  const validatePassword = (p: string) => /^(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/.test(p)

  const nextStep = () => {
    setError('')
    if (step === 1) {
      if (!form.fullName || !form.pan || !form.dob || !form.mobile || !form.email) {
        setError('All fields are required')
        return
      }
      if (!validatePAN(form.pan.toUpperCase())) {
        setError('Invalid PAN format (e.g., ABCDE1234F)')
        return
      }
    }
    if (step === 2) {
      handleRegister()
      return
    }
    setStep(s => s + 1)
  }

  const handleRegister = async () => {
    if (!validatePassword(passwords.password)) {
      setError('Password must be 8+ chars with 1 uppercase, 1 number, 1 special char')
      return
    }
    if (passwords.password !== passwords.confirm) {
      setError('Passwords do not match')
      return
    }
    setLoading(true)
    setError('')

    // Create user server-side (email auto-confirmed, no verification email sent)
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: form.email,
        password: passwords.password,
        fullName: form.fullName,
        pan: form.pan.toUpperCase(),
        dob: form.dob,
        mobile: form.mobile,
        taxpayerType: type.toLowerCase().replace('/', '_'),
      }),
    })

    const { error: regError } = await res.json()
    if (regError) { setError(regError); setLoading(false); return }

    // Auto sign-in immediately after registration
    const supabase = createClient()
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: passwords.password,
    })

    if (signInError) { setError(signInError.message); setLoading(false); return }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#003580] to-[#002060] flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-[#003580] px-6 py-5 text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-2 overflow-hidden p-1">
              <img src="/logo.png" alt="Practical Eduskills" className="w-full h-full object-contain" />
            </div>
            <h1 className="text-white font-bold">Register — Educational Simulation</h1>
            <p className="text-[#F7941D] text-xs mt-0.5 font-semibold">Practical Eduskills</p>
          </div>

          {/* Progress */}
          <div className="px-6 pt-5 pb-0">
            <Progress value={((step + 1) / STEPS.length) * 100} className="h-1.5 mb-2" />
            <div className="flex justify-between text-xs text-gray-500">
              {STEPS.map((s, i) => (
                <span key={s} className={i <= step ? 'text-[#003580] font-semibold' : ''}>{s}</span>
              ))}
            </div>
          </div>

          <div className="p-6 space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-2 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* Step 0: Taxpayer Type */}
            {step === 0 && (
              <div>
                <h2 className="font-semibold text-gray-800 mb-3">Select Taxpayer Type</h2>
                <div className="grid grid-cols-2 gap-3">
                  {TAXPAYER_TYPES.map((t) => (
                    <button
                      key={t}
                      onClick={() => setType(t)}
                      className={`border-2 rounded-lg p-3 text-sm font-medium transition-all duration-150 ${
                        type === t
                          ? 'border-[#003580] bg-[#003580]/5 text-[#003580]'
                          : 'border-gray-200 hover:border-gray-300 text-gray-700'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 1: Basic Details */}
            {step === 1 && (
              <div className="space-y-3">
                <h2 className="font-semibold text-gray-800">Basic Details</h2>
                <div>
                  <Label>Full Name</Label>
                  <Input value={form.fullName} onChange={e => setForm(f => ({ ...f, fullName: e.target.value }))} placeholder="As per PAN card" />
                </div>
                <div>
                  <Label>PAN (Simulated)</Label>
                  <Input
                    value={form.pan}
                    onChange={e => setForm(f => ({ ...f, pan: e.target.value.toUpperCase() }))}
                    placeholder="ABCDE1234F"
                    maxLength={10}
                    className="uppercase"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Date of Birth</Label>
                    <Input type="date" value={form.dob} onChange={e => setForm(f => ({ ...f, dob: e.target.value }))} />
                  </div>
                  <div>
                    <Label>Mobile</Label>
                    <Input value={form.mobile} onChange={e => setForm(f => ({ ...f, mobile: e.target.value }))} placeholder="10-digit number" maxLength={10} />
                  </div>
                </div>
                <div>
                  <Label>Email</Label>
                  <Input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@example.com" />
                </div>
              </div>
            )}

            {/* Step 2: Password */}
            {step === 2 && (
              <div className="space-y-3">
                <h2 className="font-semibold text-gray-800">Set Password</h2>
                <div>
                  <Label>Password</Label>
                  <div className="relative">
                    <Input
                      type={showPass ? 'text' : 'password'}
                      value={passwords.password}
                      onChange={e => setPasswords(p => ({ ...p, password: e.target.value }))}
                      placeholder="Min 8 chars, 1 upper, 1 number, 1 special"
                      className="pr-10"
                    />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <Label>Confirm Password</Label>
                  <Input
                    type="password"
                    value={passwords.confirm}
                    onChange={e => setPasswords(p => ({ ...p, confirm: e.target.value }))}
                    placeholder="Re-enter password"
                  />
                </div>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li className={passwords.password.length >= 8 ? 'text-green-600' : ''}>• Minimum 8 characters</li>
                  <li className={/[A-Z]/.test(passwords.password) ? 'text-green-600' : ''}>• At least 1 uppercase letter</li>
                  <li className={/[0-9]/.test(passwords.password) ? 'text-green-600' : ''}>• At least 1 number</li>
                  <li className={/[^A-Za-z0-9]/.test(passwords.password) ? 'text-green-600' : ''}>• At least 1 special character</li>
                </ul>
              </div>
            )}

            {/* Navigation */}
            <div className="flex gap-3 pt-2">
              {step > 0 && (
                <Button variant="outline" onClick={() => setStep(s => s - 1)} className="flex-1">
                  Back
                </Button>
              )}
              {step < 2 ? (
                <Button
                  onClick={nextStep}
                  disabled={step === 0 && !type}
                  className="flex-1 bg-[#003580] hover:bg-[#0052A5] text-white"
                >
                  Continue
                </Button>
              ) : (
                <Button
                  onClick={nextStep}
                  disabled={loading}
                  className="flex-1 bg-[#2E7D32] hover:bg-[#1B5E20] text-white"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                  {loading ? 'Registering…' : 'Complete Registration'}
                </Button>
              )}
            </div>

            <p className="text-center text-sm text-gray-600">
              Already registered?{' '}
              <Link href="/login" className="text-[#0052A5] hover:text-[#F7941D] font-semibold transition-colors duration-150">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
