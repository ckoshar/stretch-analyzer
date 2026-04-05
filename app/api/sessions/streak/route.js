import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await supabase
    .from('sessions')
    .select('date')
    .eq('user_id', user.id)
    .order('date', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  if (!data || data.length === 0) return NextResponse.json({ streak: 0 })

  // Get distinct dates (YYYY-MM-DD)
  const distinctDates = [...new Set(data.map(s => new Date(s.date).toISOString().split('T')[0]))].sort().reverse()

  const today = new Date().toISOString().split('T')[0]
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]

  if (distinctDates[0] !== today && distinctDates[0] !== yesterday) {
    return NextResponse.json({ streak: 0 })
  }

  let streak = 1
  for (let i = 1; i < distinctDates.length; i++) {
    const prev = new Date(distinctDates[i - 1])
    const curr = new Date(distinctDates[i])
    const diffDays = Math.round((prev - curr) / 86400000)
    if (diffDays === 1) {
      streak++
    } else {
      break
    }
  }

  return NextResponse.json({ streak })
}
