import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const sessionId = searchParams.get('session_id')
  const assessmentResultId = searchParams.get('assessment_result_id')

  let query = supabase
    .from('media')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (sessionId) query = query.eq('session_id', sessionId)
  if (assessmentResultId) query = query.eq('assessment_result_id', assessmentResultId)

  const { data, error } = await query

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  // Generate signed URLs for each media item
  const mediaWithUrls = await Promise.all(
    (data || []).map(async (item) => {
      const { data: signedData } = await supabase.storage
        .from('user-media')
        .createSignedUrl(item.storage_path, 3600) // 1 hour expiry

      return { ...item, signed_url: signedData?.signedUrl || null }
    })
  )

  return NextResponse.json(mediaWithUrls)
}
