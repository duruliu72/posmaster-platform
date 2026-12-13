import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { authenticate, type Role, type User } from './users';

const STORAGE_KEY = 'pos-auth';
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

interface StoredSession {
  user: User;
  expiresAt: number;
}

interface AuthContextValue {
  user: User | null;
  login: (email: string, password: string, remember: boolean) => Promise<User>;
  logout: () => void;
  hasRole: (...roles: Role[]) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readSession(): User | null {
  for (const store of [localStorage, sessionStorage]) {
    try {
      const raw = store.getItem(STORAGE_KEY);
      if (!raw) continue;
      const s = JSON.parse(raw) as StoredSession;
      if (s.expiresAt > Date.now()) return s.user;
      store.removeItem(STORAGE_KEY);
    } catch {
      /* storage unavailable or corrupt */
    }
  }
  return null;
}

function clearSession() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable */
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readSession);

  const login = useCallback(async (email: string, password: string, remember: boolean) => {
    const u = await authenticate(email, password);
    clearSession();
    try {
      const session: StoredSession = { user: u, expiresAt: Date.now() + SESSION_TTL_MS };
      (remember ? localStorage : sessionStorage).setItem(STORAGE_KEY, JSON.stringify(session));
    } catch {
      /* storage unavailable: session lasts for this page only */
    }
    setUser(u);
    return u;
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const hasRole = useCallback((...roles: Role[]) => !!user && roles.includes(user.role), [user]);

  const value = useMemo(() => ({ user, login, logout, hasRole }), [user, login, logout, hasRole]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
