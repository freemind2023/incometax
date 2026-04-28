import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function POST(req: NextRequest) {
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )

  try {
    const { email, password, fullName, pan, dob, mobile, taxpayerType } = await req.json()

    if (!email || !password || !pan) {
      return NextResponse.json({ data: null, error: 'Email, password, and PAN are required' }, { status: 400 })
    }

    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    })

    if (authError) return NextResponse.json({ data: null, error: authError.message }, { status: 400 })

    await supabaseAdmin.from('profiles').upsert({
      id: authData.user.id,
      full_name: fullName,
      pan: pan.toUpperCase(),
      date_of_birth: dob,
      mobile,
      email,
      taxpayer_type: taxpayerType ?? 'individual',
    })

    try { await supabaseAdmin.rpc('seed_demo_data', { p_user_id: authData.user.id }) } catch { /* noop */ }

    return NextResponse.json({ data: { userId: authData.user.id }, error: null }, { status: 201 })
  } catch {
    return NextResponse.json({ data: null, error: 'Internal server error' }, { status: 500 })
  }
}
