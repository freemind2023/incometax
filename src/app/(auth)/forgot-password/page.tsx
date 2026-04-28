'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Loader2, CheckCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const supabase = createClient()
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    })
    if (error) { setError(error.message); setLoading(false) }
    else setSent(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#003580] to-[#002060] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-[#003580] px-6 py-5 text-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-2 overflow-hidden p-1">
            <img src="/logo.png" alt="Practical Eduskills" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-white font-bold">Forgot Password</h1>
          <p className="text-[#F7941D] text-xs mt-0.5 font-semibold">Practical Eduskills</p>
        </div>
        <div className="p-6">
          {sent ? (
            <div className="text-center space-y-3">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
              <p className="text-gray-700 text-sm">Password reset link sent to <strong>{email}</strong></p>
              <Link href="/login" className="text-[#0052A5] hover:text-[#F7941D] text-sm font-semibold">
                Back to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && <div className="bg-red-50 border border-red-200 rounded p-3 text-sm text-red-700">{error}</div>}
              <div>
                <Label htmlFor="email">Registered Email</Label>
                <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="email@example.com" />
              </div>
              <Button type="submit" disabled={loading} className="w-full bg-[#003580] hover:bg-[#0052A5] text-white">
                {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                {loading ? 'Sending…' : 'Send Reset Link'}
              </Button>
              <p className="text-center text-sm">
                <Link href="/login" className="text-[#0052A5] hover:text-[#F7941D]">Back to Login</Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
