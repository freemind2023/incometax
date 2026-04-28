'use client'

import { useState } from 'react'
import { useProfile } from '@/hooks/useProfile'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Loader2, CheckCircle } from 'lucide-react'

export default function ProfilePage() {
  const { profile, loading, updateProfile } = useProfile()
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({ full_name: '', mobile: '' })

  if (loading) return <div className="flex items-center justify-center h-40"><Loader2 className="w-6 h-6 animate-spin text-[#003580]" /></div>

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    await updateProfile({ full_name: form.full_name || profile?.full_name || '', mobile: form.mobile || profile?.mobile || '' })
    setSaved(true)
    setSaving(false)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-xl font-bold text-gray-800 mb-6">My Profile</h1>

      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
          <div className="w-14 h-14 rounded-full bg-[#003580] flex items-center justify-center">
            <span className="text-white font-black text-xl">{profile?.full_name?.[0] ?? 'U'}</span>
          </div>
          <div>
            <div className="font-semibold text-gray-800">{profile?.full_name ?? 'User'}</div>
            <div className="text-sm text-gray-500">PAN: {profile?.pan ?? '—'}</div>
            <div className="text-xs text-gray-400 capitalize">{profile?.taxpayer_type} taxpayer</div>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>Full Name</Label>
              <Input
                defaultValue={profile?.full_name ?? ''}
                onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))}
                placeholder="Full name"
              />
            </div>
            <div>
              <Label>PAN (Locked)</Label>
              <Input value={profile?.pan ?? ''} disabled className="bg-gray-50" />
            </div>
            <div>
              <Label>Date of Birth</Label>
              <Input type="date" defaultValue={profile?.date_of_birth ?? ''} disabled className="bg-gray-50" />
            </div>
            <div>
              <Label>Mobile</Label>
              <Input
                defaultValue={profile?.mobile ?? ''}
                onChange={e => setForm(f => ({ ...f, mobile: e.target.value }))}
                placeholder="Mobile number"
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input value={profile?.email ?? ''} disabled className="bg-gray-50" />
            </div>
            <div>
              <Label>Taxpayer Type</Label>
              <Input value={profile?.taxpayer_type ?? ''} disabled className="bg-gray-50 capitalize" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button type="submit" disabled={saving} className="bg-[#003580] hover:bg-[#0052A5] text-white">
              {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              {saving ? 'Saving…' : 'Save Changes'}
            </Button>
            {saved && (
              <div className="flex items-center gap-1 text-sm text-green-600">
                <CheckCircle className="w-4 h-4" />
                Saved successfully
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
