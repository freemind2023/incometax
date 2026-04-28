'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Bell, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import type { Notice } from '@/types'

const STATUS_CONFIG: Record<string, { color: string; icon: typeof Bell }> = {
  pending:   { color: 'bg-orange-100 text-orange-700', icon: Clock },
  responded: { color: 'bg-blue-100 text-blue-700',    icon: CheckCircle },
  resolved:  { color: 'bg-green-100 text-green-700',  icon: CheckCircle },
}

export default function NoticesPage() {
  const [notices, setNotices] = useState<Notice[]>([])
  const [selected, setSelected] = useState<Notice | null>(null)
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetch = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { setLoading(false); return }
      const { data } = await supabase.from('notices').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
      setNotices(data ?? [])
      setLoading(false)
    }
    fetch()
  }, [supabase])

  const handleRespond = async () => {
    if (!selected) return
    await supabase.from('notices').update({ status: 'responded' }).eq('id', selected.id)
    setNotices(n => n.map(no => no.id === selected.id ? { ...no, status: 'responded' } : no))
    setSelected(null)
    setResponse('')
  }

  if (loading) return <div className="flex justify-center py-12"><div className="animate-spin w-6 h-6 border-2 border-[#003580] border-t-transparent rounded-full" /></div>

  return (
    <div className="max-w-4xl">
      <div className="flex items-center gap-3 mb-6">
        <Bell className="w-5 h-5 text-[#003580]" />
        <h1 className="text-xl font-bold text-gray-800">Notices & Letters</h1>
      </div>

      {notices.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-500">No notices at this time.</div>
      ) : (
        <div className="space-y-3">
          {notices.map((notice) => {
            const cfg = STATUS_CONFIG[notice.status] ?? STATUS_CONFIG.pending
            const Icon = cfg.icon
            const daysLeft = notice.response_due ? Math.ceil((new Date(notice.response_due).getTime() - Date.now()) / 86400000) : null
            return (
              <div key={notice.id} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <AlertCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${notice.status === 'pending' ? 'text-orange-500' : 'text-green-500'}`} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-gray-800 text-sm capitalize">{notice.notice_type?.replace(/_/g, ' ')}</span>
                        <span className="text-xs text-gray-500">Section {notice.section}</span>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cfg.color}`}>
                          <Icon className="w-3 h-3 inline mr-1" />
                          {notice.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1 truncate">{notice.description}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                        <span>Issued: {notice.issued_date}</span>
                        {daysLeft !== null && (
                          <span className={daysLeft < 7 ? 'text-red-500 font-semibold' : ''}>
                            {daysLeft > 0 ? `${daysLeft} days to respond` : 'Response overdue'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  {notice.status === 'pending' && (
                    <Button size="sm" onClick={() => setSelected(notice)} className="flex-shrink-0 bg-[#003580] hover:bg-[#0052A5] text-white">
                      Respond
                    </Button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Respond to Notice — Section {selected?.section}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-700">{selected?.description}</div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Your Response</label>
              <textarea
                value={response}
                onChange={e => setResponse(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none"
                rows={4}
                placeholder="Enter your response..."
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setSelected(null)} className="flex-1">Cancel</Button>
              <Button onClick={handleRespond} className="flex-1 bg-[#003580] hover:bg-[#0052A5] text-white">Submit Response</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
