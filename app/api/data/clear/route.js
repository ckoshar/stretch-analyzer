import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function DELETE() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  // Delete all user data from all tables
  await Promise.all([
    supabase.from('media').delete().eq('user_id', user.id),
    supabase.from('pain_log').delete().eq('user_id', user.id),
    supabase.from('owned_equipment').delete().eq('user_id', user.id),
    supabase.from('assessment_results').delete().eq('user_id', user.id),
    supabase.from('sessions').delete().eq('user_id', user.id),
    supabase.from('profiles').delete().eq('user_id', user.id),
  ])

  // Delete storage folder
  const { data: files } = await supabase.storage
    .from('user-media')
    .list(user.id)

  if (files && files.length > 0) {
    const paths = files.map(f => `${user.id}/${f.name}`)
    await supabase.storage.from('user-media').remove(paths)
  }

  return NextResponse.json({ success: true })
}
