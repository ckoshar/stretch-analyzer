import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await supabase
    .from('owned_equipment')
    .select('equipment_ids')
    .eq('user_id', user.id)
    .single()

  if (error || !data) return NextResponse.json([])
  return NextResponse.json(data.equipment_ids || [])
}

export async function PUT(request) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const equipmentIds = body.equipmentIds || body.equipment_ids || body

  const { data, error } = await supabase
    .from('owned_equipment')
    .upsert({ user_id: user.id, equipment_ids: equipmentIds }, { onConflict: 'user_id' })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data.equipment_ids || [])
}
