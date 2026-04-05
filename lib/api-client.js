// API client — drop-in replacement for storage.js
// All functions are async and use fetch to API routes

export async function getProfile() {
  const res = await fetch('/api/profile')
  if (!res.ok) return null
  const data = await res.json()
  if (!data || data.error) return null
  // Map DB column names to app-expected camelCase
  return {
    painAreas: data.pain_areas || [],
    theme: data.theme || 'dark',
    audioEnabled: data.audio_enabled !== false,
    preferredCamera: data.preferred_camera || 'default',
    ...data,
  }
}

export async function saveProfile(profile) {
  const res = await fetch('/api/profile', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      pain_areas: profile.painAreas || profile.pain_areas || [],
      theme: profile.theme || 'dark',
      audio_enabled: profile.audioEnabled !== undefined ? profile.audioEnabled : (profile.audio_enabled !== false),
      preferred_camera: profile.preferredCamera || profile.preferred_camera || 'default',
    }),
  })
  const data = await res.json()
  return {
    painAreas: data.pain_areas || [],
    theme: data.theme || 'dark',
    audioEnabled: data.audio_enabled !== false,
    preferredCamera: data.preferred_camera || 'default',
    ...data,
  }
}

export async function createDefaultProfile(painAreas) {
  const res = await fetch('/api/profile', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      pain_areas: painAreas || [],
      theme: 'dark',
      audio_enabled: true,
      preferred_camera: 'default',
    }),
  })
  const data = await res.json()
  return {
    painAreas: data.pain_areas || painAreas || [],
    theme: data.theme || 'dark',
    audioEnabled: data.audio_enabled !== false,
    preferredCamera: data.preferred_camera || 'default',
    ...data,
  }
}

export async function getSessions() {
  const res = await fetch('/api/sessions')
  if (!res.ok) return []
  const data = await res.json()
  // Map DB columns to camelCase for app compatibility
  return (data || []).map(s => ({
    ...s,
    routineId: s.routine_id,
    routineName: s.routine_name,
    mobilityScore: s.mobility_score,
  }))
}

export async function saveSession(session) {
  const res = await fetch('/api/sessions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(session),
  })
  const data = await res.json()
  return {
    ...data,
    routineId: data.routine_id,
    routineName: data.routine_name,
    mobilityScore: data.mobility_score,
  }
}

export async function getSessionsByDateRange(start, end) {
  const sessions = await getSessions()
  return sessions.filter(s => {
    const d = new Date(s.date)
    return d >= new Date(start) && d <= new Date(end)
  })
}

export async function getStreak() {
  const res = await fetch('/api/sessions/streak')
  if (!res.ok) return 0
  const data = await res.json()
  return data.streak || 0
}

export async function getAssessmentResults() {
  const res = await fetch('/api/assessments')
  if (!res.ok) return []
  const data = await res.json()
  return (data || []).map(r => ({
    ...r,
    assessmentId: r.assessment_id,
    angleResults: r.angle_results,
    allMeasuredAngles: r.all_measured_angles,
    overallScore: r.overall_score,
    identifiedWeaknesses: r.identified_weaknesses,
  }))
}

export async function saveAssessmentResult(result) {
  const res = await fetch('/api/assessments', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(result),
  })
  const data = await res.json()
  return {
    ...data,
    assessmentId: data.assessment_id,
    angleResults: data.angle_results,
    allMeasuredAngles: data.all_measured_angles,
    overallScore: data.overall_score,
    identifiedWeaknesses: data.identified_weaknesses,
  }
}

export async function getOwnedEquipment() {
  const res = await fetch('/api/equipment')
  if (!res.ok) return []
  return await res.json()
}

export async function saveOwnedEquipment(equipmentIds) {
  const res = await fetch('/api/equipment', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ equipmentIds }),
  })
  if (!res.ok) return equipmentIds
  return await res.json()
}

export async function getPainLog() {
  const res = await fetch('/api/pain')
  if (!res.ok) return []
  return await res.json()
}

export async function addPainEntry(entry) {
  const res = await fetch('/api/pain', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
  })
  if (!res.ok) return null
  return await res.json()
}

export async function exportData() {
  const res = await fetch('/api/data/export')
  if (!res.ok) return '{}'
  const data = await res.json()
  return JSON.stringify(data, null, 2)
}

export async function clearAllData() {
  const res = await fetch('/api/data/clear', { method: 'DELETE' })
  return res.ok
}

export async function uploadMedia(blob, mediaType, metadata, sessionId, assessmentResultId) {
  const formData = new FormData()
  formData.append('file', blob, 'capture.jpg')
  formData.append('media_type', mediaType || 'snapshot')
  formData.append('metadata', JSON.stringify(metadata || {}))
  if (sessionId) formData.append('session_id', sessionId)
  if (assessmentResultId) formData.append('assessment_result_id', assessmentResultId)

  const res = await fetch('/api/media/upload', {
    method: 'POST',
    body: formData,
  })
  if (!res.ok) return null
  return await res.json()
}

export async function getMedia(sessionId, assessmentResultId) {
  const params = new URLSearchParams()
  if (sessionId) params.set('session_id', sessionId)
  if (assessmentResultId) params.set('assessment_result_id', assessmentResultId)

  const res = await fetch(`/api/media?${params.toString()}`)
  if (!res.ok) return []
  return await res.json()
}
