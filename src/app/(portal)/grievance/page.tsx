'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { CheckCircle } from 'lucide-react'

const CATEGORIES = [
  'ITR Processing Delay', 'Refund Not Received', 'TDS Mismatch',
  'AIS Data Error', 'PAN Related Issue', 'Login Issue', 'Other',
]

export default function GrievancePage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ category: '', subject: '', description: '', email: '' })
  const [token] = useState(`GRV${Date.now().toString().slice(-8)}`)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="max-w-2xl">
        <div className="bg-white rounded-xl border border-green-200 p-8 text-center space-y-4">
          <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
          <h2 className="text-xl font-bold text-gray-800">Grievance Submitted</h2>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-xs text-gray-500 mb-1">Grievance Token</div>
            <div className="font-mono font-bold text-[#003580] text-lg">{token}</div>
          </div>
          <p className="text-sm text-gray-500">Your grievance has been recorded. Expected resolution: 15-30 working days (simulation).</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-xl font-bold text-gray-800 mb-6">Submit Grievance</h1>
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Category</Label>
            <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} required className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm mt-1">
              <option value="">Select category</option>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <Label>Subject</Label>
            <Input value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} placeholder="Brief subject of grievance" required />
          </div>
          <div>
            <Label>Description</Label>
            <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} required rows={5} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none mt-1" placeholder="Describe your issue in detail..." />
          </div>
          <div>
            <Label>Contact Email</Label>
            <Input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@example.com" required />
          </div>
          <Button type="submit" className="w-full bg-[#003580] hover:bg-[#0052A5] text-white">
            Submit Grievance
          </Button>
        </form>
      </div>
    </div>
  )
}
