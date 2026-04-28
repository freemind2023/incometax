import { createServerSupabaseClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Sidebar from '@/components/layout/Sidebar'

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, pan')
    .eq('id', user.id)
    .single()

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <div className="relative flex-shrink-0">
        <Sidebar profile={profile} />
      </div>
      <main className="flex-1 overflow-y-auto">
        {/* Portal Header Bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-4 sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#003580] rounded flex items-center justify-center">
              <span className="text-white font-black text-xs">IT</span>
            </div>
            <span className="text-sm font-semibold text-[#003580]">e-Filing Portal</span>
          </div>
          <span className="text-xs text-gray-400 hidden md:block">|</span>
          <span className="text-xs text-gray-500 hidden md:block">
            {profile?.full_name && `Welcome, ${profile.full_name}`}
            {profile?.pan && ` | PAN: ${profile.pan}`}
          </span>
        </div>
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  )
}
