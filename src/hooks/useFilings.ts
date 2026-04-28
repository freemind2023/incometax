'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { ITRFiling } from '@/types'

export function useFilings() {
  const [filings, setFilings] = useState<ITRFiling[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchFilings = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { setLoading(false); return }

      const { data } = await supabase
        .from('itr_filings')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      setFilings(data ?? [])
      setLoading(false)
    }
    fetchFilings()
  }, [supabase])

  return { filings, loading }
}
