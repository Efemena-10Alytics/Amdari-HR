"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ApiError, apiBaseURL, errorMessage } from "@/lib/api";
import { hrLogin, hrLogout, hrProfile, isHrPersonnel, type HrUser } from "./hr-auth";

/** Its own key: an HR token is not interchangeable with the main portal's. */
const STORAGE_KEY = "amdari_hr_session";

type StoredSession = { token: string; user: HrUser };

/** "loading" lasts until the stored token has been checked against the API. */
export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

type AuthState = { session: StoredSession | null; status: AuthStatus };

function readStorage(): StoredSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredSession;
    return typeof parsed?.token === "string" && parsed.user ? parsed : null;
  } catch {
    return null;
  }
}

function writeStorage(session: StoredSession | null) {
  if (typeof window === "undefined") return;
  try {
    if (session) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // A blocked or full store only costs us the "stay signed in" part.
  }
}

/**
 * localStorage is an external store, so the session is held outside React and
 * read through useSyncExternalStore. That keeps the first client render in
 * step with what is on disk without seeding state from an effect.
 */
const SERVER_STATE: AuthState = { session: null, status: "loading" };

let state: AuthState | null = null;
const listeners = new Set<() => void>();

function getSnapshot(): AuthState {
  if (!state) {
    const session = readStorage();
    // A stored session still has to be proven against /hr/auth/me.
    state = { session, status: session ? "loading" : "unauthenticated" };
  }
  return state;
}

function getServerSnapshot(): AuthState {
  return SERVER_STATE;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function setState(next: AuthState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function setSession(session: StoredSession | null, status: AuthStatus) {
  writeStorage(session);
  setState({ session, status });
}

/**
 * The status as the store holds it right now, bypassing React's render cycle.
 *
 * Signing in updates the store and navigates in the same tick, so a component
 * can still be rendering the previous value when its effect runs. A guard that
 * acted on that stale value would bounce a freshly signed-in user back to the
 * sign-in page.
 */
export function currentAuthStatus(): AuthStatus {
  return getSnapshot().status;
}

type AuthValue = {
  user: HrUser | null;
  token: string | null;
  status: AuthStatus;
  signIn: (email: string, password: string) => Promise<HrUser>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { session, status } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const revalidated = useRef(false);

  useEffect(() => {
    if (revalidated.current) return;
    revalidated.current = true;

    const stored = getSnapshot().session;
    if (!stored) return;

    // Without an API URL the stored session is all we have to go on.
    if (!apiBaseURL) {
      setState({ session: stored, status: "authenticated" });
      return;
    }

    const controller = new AbortController();

    hrProfile(stored.token, controller.signal)
      .then((user) => setSession({ token: stored.token, user }, "authenticated"))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        // 401 and 403 mean the token is gone or no longer HR; anything else
        // (a network blip) should not sign someone out mid-session.
        const code = error instanceof ApiError ? error.status : 0;
        if (code === 401 || code === 403) setSession(null, "unauthenticated");
        else setState({ session: stored, status: "authenticated" });
      });

    return () => controller.abort();
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const { token, user } = await hrLogin(email, password);

    if (!isHrPersonnel(user)) {
      throw new ApiError("Access denied. Only HR personnel can log in here.", 403, null);
    }

    setSession({ token, user }, "authenticated");
    return user;
  }, []);

  const signOut = useCallback(async () => {
    const token = getSnapshot().session?.token;
    setSession(null, "unauthenticated");

    if (!token) return;
    try {
      await hrLogout(token);
    } catch {
      // The local session is already gone; a failed revoke must not block it.
    }
  }, []);

  const value = useMemo<AuthValue>(
    () => ({
      user: session?.user ?? null,
      token: session?.token ?? null,
      status,
      signIn,
      signOut,
    }),
    [session, signIn, signOut, status],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}

export { errorMessage };
