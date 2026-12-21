import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../api/supabaseClient.js';

const AuthContext = createContext({ accountSession: null, authReady: false });

export function AuthProvider({ children }) {
  const [accountSession, setAccountSession] = useState(null);
  const [authReady, setAuthReady] = useState(!supabase);

  useEffect(() => {
    if (!supabase) return;

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAccountSession(session);
      setAuthReady(true);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ accountSession, authReady }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
