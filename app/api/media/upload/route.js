import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const formData = await request.formData()
  const file = formData.get('file')
  const mediaType = formData.get('media_type') || 'snapshot'
  const metadata = JSON.parse(formData.get('metadata') || '{}')
  const sessionId = formData.get('session_id') || null
  const assessmentResultId = formData.get('assessment_result_id') || null

  if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })

  const filename = file.name || 'capture.jpg'
  const storagePath = `${user.id}/${Date.now()}-${filename}`

  const { error: uploadError } = await supabase.storage
    .from('user-media')
    .upload(storagePath, file, { contentType: file.type || 'image/jpeg' })

  if (uploadError) return NextResponse.json({ error: uploadError.message }, { status: 500 })

  const { data, error } = await supabase
    .from('media')
    .insert({
      user_id: user.id,
      session_id: sessionId,
      assessment_result_id: assessmentResultId,
      storage_path: storagePath,
      media_type: mediaType,
      metadata,
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
