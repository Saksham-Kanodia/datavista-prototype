const SESSION_KEY = 'datavista_demo_session_v1';
const REGISTRATIONS_KEY = 'datavista_demo_registrations_v1';

export const DEMO_STUDENT_PROFILE = {
  id: 'demo-student-local',
  name: 'Demo Student',
  email: 'demo.student@example.edu',
  role: 'student',
  mode: 'demo'
};

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return { ok: true, error: null };
  } catch {
    return {
      ok: false,
      error: 'Browser storage is unavailable. Changes will stay active only for this session.'
    };
  }
}

export function loadDemoSession() {
  const session = safeRead(SESSION_KEY, null);
  if (!session || typeof session !== 'object' || !session.id) {
    return null;
  }
  return {
    id: String(session.id),
    name: String(session.name || DEMO_STUDENT_PROFILE.name),
    email: String(session.email || DEMO_STUDENT_PROFILE.email),
    role: 'student',
    mode: 'demo',
    signedInAt: session.signedInAt || new Date().toISOString()
  };
}

export function saveDemoSession(session) {
  // Never store passwords — only minimal demo session identity.
  const sanitized = {
    id: session.id || DEMO_STUDENT_PROFILE.id,
    name: session.name || DEMO_STUDENT_PROFILE.name,
    email: session.email || DEMO_STUDENT_PROFILE.email,
    role: 'student',
    mode: 'demo',
    signedInAt: session.signedInAt || new Date().toISOString()
  };
  const result = safeWrite(SESSION_KEY, sanitized);
  return { session: sanitized, ...result };
}

export function clearDemoSession() {
  try {
    window.localStorage.removeItem(SESSION_KEY);
    return { ok: true, error: null };
  } catch {
    return {
      ok: false,
      error: 'Could not clear browser storage automatically.'
    };
  }
}

export function loadDemoRegistrations() {
  const list = safeRead(REGISTRATIONS_KEY, []);
  if (!Array.isArray(list)) return [];
  return list.filter((item) => item && item.eventId && item.userId);
}

export function saveDemoRegistrations(registrations) {
  return safeWrite(REGISTRATIONS_KEY, registrations);
}
