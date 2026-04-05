const PROFILE_KEY = 'stretchvision_profile';
const SESSIONS_KEY = 'stretchvision_sessions';
const ASSESSMENTS_KEY = 'stretchvision_assessments';
const EQUIPMENT_KEY = 'stretchvision_equipment';
const PAIN_KEY = 'stretchvision_pain';

// Profile
export function getProfile() {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem(PROFILE_KEY);
  return data ? JSON.parse(data) : null;
}

export function saveProfile(profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify({
    ...profile,
    updatedAt: new Date().toISOString()
  }));
}

export function createDefaultProfile(painAreas = []) {
  const profile = {
    painAreas,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    theme: 'dark',
    audioEnabled: true,
    preferredCamera: 'default'
  };
  saveProfile(profile);
  return profile;
}

// Sessions
export function getSessions() {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(SESSIONS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveSession(session) {
  const sessions = getSessions();
  sessions.push({
    ...session,
    id: crypto.randomUUID(),
    date: new Date().toISOString()
  });
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
  return sessions;
}

export function getSessionsByDateRange(startDate, endDate) {
  const sessions = getSessions();
  return sessions.filter(s => {
    const d = new Date(s.date);
    return d >= new Date(startDate) && d <= new Date(endDate);
  });
}

export function getStreak() {
  const sessions = getSessions();
  if (sessions.length === 0) return 0;

  const dates = [...new Set(sessions.map(s => s.date.split('T')[0]))].sort().reverse();
  let streak = 0;
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  if (dates[0] !== today && dates[0] !== yesterday) return 0;

  for (let i = 0; i < dates.length; i++) {
    const expected = new Date(Date.now() - (i * 86400000)).toISOString().split('T')[0];
    if (dates[i] === expected) {
      streak++;
    } else if (i === 0 && dates[0] === yesterday) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

// Assessment Results
export function getAssessmentResults() {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(ASSESSMENTS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveAssessmentResult(result) {
  const results = getAssessmentResults();
  results.push({
    ...result,
    id: crypto.randomUUID(),
    date: result.date || new Date().toISOString()
  });
  localStorage.setItem(ASSESSMENTS_KEY, JSON.stringify(results));
  return results;
}

// Owned Equipment
export function getOwnedEquipment() {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(EQUIPMENT_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveOwnedEquipment(equipmentIds) {
  localStorage.setItem(EQUIPMENT_KEY, JSON.stringify(equipmentIds));
}

// Pain Log
export function getPainLog() {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(PAIN_KEY);
  return data ? JSON.parse(data) : [];
}

export function addPainEntry(entry) {
  const log = getPainLog();
  log.push({
    ...entry,
    id: crypto.randomUUID(),
    date: entry.date || new Date().toISOString()
  });
  localStorage.setItem(PAIN_KEY, JSON.stringify(log));
  return log;
}

export function clearAllData() {
  localStorage.removeItem(PROFILE_KEY);
  localStorage.removeItem(SESSIONS_KEY);
  localStorage.removeItem(ASSESSMENTS_KEY);
  localStorage.removeItem(EQUIPMENT_KEY);
  localStorage.removeItem(PAIN_KEY);
}

export function exportData() {
  return JSON.stringify({
    profile: getProfile(),
    sessions: getSessions(),
    assessmentResults: getAssessmentResults(),
    ownedEquipment: getOwnedEquipment(),
    painLog: getPainLog(),
    exportedAt: new Date().toISOString()
  }, null, 2);
}
