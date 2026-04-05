import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const [profileRes, sessionsRes, assessmentsRes, equipmentRes, painRes] = await Promise.all([
    supabase.from('profiles').select('*').eq('user_id', user.id).single(),
    supabase.from('sessions').select('*').eq('user_id', user.id).order('date', { ascending: false }),
    supabase.from('assessment_results').select('*').eq('user_id', user.id).order('date', { ascending: false }),
    supabase.from('owned_equipment').select('*').eq('user_id', user.id).single(),
    supabase.from('pain_log').select('*').eq('user_id', user.id).order('date', { ascending: false }),
  ])

  return NextResponse.json({
    profile: profileRes.data || null,
    sessions: sessionsRes.data || [],
    assessments: assessmentsRes.data || [],
    equipment: equipmentRes.data?.equipment_ids || [],
    painLog: painRes.data || [],
    exportedAt: new Date().toISOString(),
  })
}
