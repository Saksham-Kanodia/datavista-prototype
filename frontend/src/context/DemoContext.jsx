import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  DEMO_STUDENT_PROFILE,
  clearDemoSession,
  loadDemoRegistrations,
  loadDemoSession,
  saveDemoRegistrations,
  saveDemoSession
} from '../utils/storage.js';

const DemoContext = createContext(null);

export function DemoProvider({ children }) {
  const [session, setSession] = useState(() => loadDemoSession());
  const [registrations, setRegistrations] = useState(() => loadDemoRegistrations());
  const [storageNotice, setStorageNotice] = useState(null);

  const loginDemoStudent = useCallback((customProfile = {}) => {
    const nextSession = {
      ...DEMO_STUDENT_PROFILE,
      name: customProfile.name?.trim() || DEMO_STUDENT_PROFILE.name,
      email: customProfile.email?.trim() || DEMO_STUDENT_PROFILE.email,
      signedInAt: new Date().toISOString()
    };
    const result = saveDemoSession(nextSession);
    setSession(result.session);
    setStorageNotice(result.error || null);
    return result.session;
  }, []);

  const logoutDemo = useCallback(() => {
    const result = clearDemoSession();
    setSession(null);
    setStorageNotice(result.error || null);
  }, []);

  const isRegisteredForEvent = useCallback(
    (eventId) => {
      if (!session) return false;
      return registrations.some(
        (entry) => entry.eventId === eventId && entry.userId === session.id
      );
    },
    [registrations, session]
  );

  const registerForEvent = useCallback(
    (event) => {
      if (!session) {
        return { ok: false, reason: 'auth-required', message: 'Sign in as a demo student to register.' };
      }
      if (!event || !event.id) {
        return { ok: false, reason: 'invalid-event', message: 'Event details could not be read.' };
      }
      if (event.status !== 'open') {
        return {
          ok: false,
          reason: event.status,
          message:
            event.status === 'full'
              ? 'This sample event is currently full.'
              : 'Registration for this sample event is closed.'
        };
      }

      const duplicate = registrations.some(
        (entry) => entry.eventId === event.id && entry.userId === session.id
      );
      if (duplicate) {
        return {
          ok: false,
          reason: 'duplicate',
          message: 'You are already registered for this event in this browser.'
        };
      }

      const newEntry = {
        id: `demo-reg-${event.id}-${Date.now()}`,
        eventId: event.id,
        eventTitle: event.title,
        eventDate: event.date,
        eventVenue: event.venue,
        eventCategory: event.category,
        userId: session.id,
        participantName: session.name,
        participantEmail: session.email,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
        source: 'demo-student'
      };

      const nextList = [newEntry, ...registrations];
      setRegistrations(nextList);
      const result = saveDemoRegistrations(nextList);
      setStorageNotice(result.error || null);

      return {
        ok: true,
        entry: newEntry,
        message: 'Demo registration saved to this browser.'
      };
    },
    [registrations, session]
  );

  const cancelRegistration = useCallback(
    (eventId) => {
      if (!session) return { ok: false };
      const nextList = registrations.filter(
        (entry) => !(entry.eventId === eventId && entry.userId === session.id)
      );
      setRegistrations(nextList);
      const result = saveDemoRegistrations(nextList);
      setStorageNotice(result.error || null);
      return { ok: true };
    },
    [registrations, session]
  );

  const value = useMemo(
    () => ({
      session,
      registrations,
      storageNotice,
      loginDemoStudent,
      logoutDemo,
      isRegisteredForEvent,
      registerForEvent,
      cancelRegistration
    }),
    [
      session,
      registrations,
      storageNotice,
      loginDemoStudent,
      logoutDemo,
      isRegisteredForEvent,
      registerForEvent,
      cancelRegistration
    ]
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) {
    throw new Error('useDemo must be used inside DemoProvider');
  }
  return ctx;
}
